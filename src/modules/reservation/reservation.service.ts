import moment from 'moment'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Prisma } from '@prisma/client'

import { PrismaService } from '@modules/prisma/prisma.service'
import {
  ReservationListInput,
  ReservationUtilizationInput,
  RiSummaryArg,
  RiSummaryFilter,
} from './dto/reservation-list.input'
import { DateRange } from '@common/entities/date-range.entity'
import { isEmpty } from 'lodash'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AzureUtils, IntegrationUtils, StringUtils } from '@utils'
import { ReservationDetailEntity } from './entities/reservation-detail.entity'
import { ReservationItemEntity } from './entities/paginated-reservation-list.entity'
import { ReservationDetailInput } from './dto/reservation-detail.input'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { ReservationSummaryEntity } from './entities/reservation-summary-entity'
import { SpendOvertimeEntity } from '@common/entities/spend-overtime.entity'
import { CipherData } from '@common/types/cipher-credentials'

import { SecurityService } from '@modules/security/security.service'
import AwsKmsUtils from '@utils/aws.kms.utils'
import {
  BillingAccount,
  BillingManagementClient,
  Reservation,
} from '@azure/arm-billing'
import {
  ConsumptionManagementClient,
  ReservationsSummariesListOptionalParams,
  Datagrain,
  ReservationsDetailsListOptionalParams,
} from '@azure/arm-consumption'

@Injectable()
export class ReservationService {
  private readonly logger = new Logger(ReservationService.name)
  private readonly securityService: SecurityService
  private readonly AZURE_AVG_HOURS_IN_MONTH = 730

  constructor(private readonly prisma: PrismaService) {}

  /**
   * This method generates a SQL query to fetch the latest reservation utilization data.
   * The query calculates several metrics such as hours purchased, hours used, net savings, potential savings, unused hours, and cost for unused hours.
   * The metrics are calculated for each reservation within the provided date range.
   *
   * @param {DateRange} dateRange - An object containing the start and end dates for the range within which to fetch the data.
   * @returns {Prisma.Sql} - A Prisma SQL query that can be executed to fetch the data.
   */
  private getNewestReservationUtilizationQuery(
    dateRange: DateRange,
  ): Prisma.Sql {
    return Prisma.sql`
     latest_utilization AS (
      SELECT DISTINCT ON (rud."reservationId") rud."reservationId",
                          rud."purchasedHours"                       AS hours_purchased,
                          (rud."purchasedHours" - rud."unusedHours") AS hours_used,
                          rud."netSavings",
                          rud."potentialSavings",
                          rud."unusedHours"                          AS hours_unused,
                          rud."costForUnusedHours"                   AS cost_for_unused_hours,
                          avg(rud."percentage")                      as "percentage"
      FROM cloud_provider_driver.reservations_utilization_daily rud
      WHERE rud.date >= ${moment.utc(dateRange.from).toDate()}
      AND rud.date <= ${moment.utc(dateRange.to).toDate()}
      group by rud."reservationId", rud."purchasedHours", rud."purchasedHours", rud."unusedHours",
            rud."netSavings", rud."potentialSavings", rud."unusedHours",
            rud."costForUnusedHours")
    `
  }

  // Use for summary query
  private getSummaryFilterQuery(filter: RiSummaryFilter): Prisma.Sql {
    const servicesFilter = filter?.serviceNames?.length
      ? Prisma.sql([
          `AND r."serviceName" IN ('${filter.serviceNames.join(`','`)}')`,
        ])
      : Prisma.empty

    const accountFilter = filter?.integrationId?.length
      ? Prisma.sql([`AND i."id" IN ('${filter.integrationId.join(`','`)}')`])
      : Prisma.empty

    const instanceTypesFilter = filter?.instanceTypes?.length
      ? Prisma.sql([
          `AND r."instanceType" IN ('${filter.instanceTypes.join(`','`)}')`,
        ])
      : Prisma.empty

    const statusFilter = filter?.status?.length
      ? Prisma.sql([`AND rud."status" IN ('${filter.status.join(`','`)}')`])
      : Prisma.empty

    const reservationIdFilter = filter?.id
      ? Prisma.sql`AND r.id = ${filter.id}`
      : Prisma.empty

    return Prisma.sql`
     ${servicesFilter} ${accountFilter} ${instanceTypesFilter} ${statusFilter} ${reservationIdFilter}
    `
  }

  private getReservationCoverageQuery(filter: RiSummaryFilter): Prisma.Sql {
    if (!filter?.serviceNames?.length) {
      return Prisma.empty
    }
    return Prisma.sql`AND arcd."serviceName" in (${Prisma.join(
      filter.serviceNames,
    )})`
  }

  // Use for both list and utilization overtime query
  private getFilterQuery(filter: RiSummaryFilter): Prisma.Sql {
    const servicesFilter = filter?.serviceNames?.length
      ? Prisma.sql([
          `AND r."service" IN ('${filter.serviceNames.join(`','`)}')`,
        ])
      : Prisma.empty

    const accountFilter = filter?.integrationId?.length
      ? Prisma.sql([
          `AND r."integration_id" IN ('${filter.integrationId.join(`','`)}')`,
        ])
      : Prisma.empty

    const instanceTypesFilter = filter?.instanceTypes?.length
      ? Prisma.sql([
          `AND r."instance_type" IN ('${filter.instanceTypes.join(`','`)}')`,
        ])
      : Prisma.empty

    const statusFilter = filter?.status?.length
      ? Prisma.sql([`AND rud."status" IN ('${filter.status.join(`','`)}')`])
      : Prisma.empty

    const reservationIdFilter = filter?.id
      ? Prisma.sql`AND r.id = ${filter.id}`
      : Prisma.empty

    return Prisma.sql`
      ${servicesFilter} ${accountFilter} ${instanceTypesFilter} ${statusFilter} ${reservationIdFilter}
    `
  }

  /**
   * Get all the list of reservations and
   * also aggregate reservation utilization to the reservation item
   *
   * @param orgId
   * @param input ReservationListInput
   * @returns reservation and utilization
   */
  async getReservationList(orgId: number, input: ReservationListInput) {
    const { fromDate, toDate, orderBy, isFetchAll, skip, take, filter } = input

    const dateRange: DateRange = {
      from: moment.utc(fromDate).toDate(),
      to: moment.utc(toDate).toDate(),
    }

    const pagingQuery = isFetchAll
      ? Prisma.empty
      : Prisma.sql`OFFSET ${skip} LIMIT ${take}`

    const filterQuery = this.getFilterQuery(filter)

    const providerQuery = filter?.provider
      ? Prisma.sql`AND i."provider"::TEXT = ${filter?.provider}`
      : Prisma.empty

    const orderByQuery = !isEmpty(orderBy)
      ? Prisma.sql([
          `ORDER BY ${orderBy
            .map(
              (item) =>
                `${StringUtils.convertCamelToSnakeCase(item.field)} ${
                  item.direction
                }`,
            )
            .join(', ')}`,
        ])
      : Prisma.empty

    const newestReservationUtilizationQuery =
      this.getNewestReservationUtilizationQuery(dateRange)

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    //? 1. Get all reservations by org and calculate utilization
    const reservationQuery = Prisma.sql`
      SELECT
        r.id,
        r."subscriptionId",
        i.name                 AS account_name,
        r."instanceType",
        r."serviceName"        AS service,
        r."subscriptionStatus" AS status,
        r."integrationId",
        r."reservationName",
        r."tenancy",
        r."numberOfInstances"
      FROM
        cloud_provider_driver.reservation r
        LEFT JOIN cloud_provider_driver.integration i
          ON r."integrationId" = i.id
        ${join}
      WHERE
        ${where}
        AND i."isDeleted" = FALSE
        AND r."isDeleted" = FALSE
        AND r."startDate" < ${dateRange.to}
        ${providerQuery}
    `

    //? 2. Join with the newest utilization to get the newest status and percentage
    const query = Prisma.sql`
      WITH
        reservation as (${reservationQuery}),
       ${newestReservationUtilizationQuery}
      SELECT r.id,
            r."subscriptionId"    AS "subscriptionId",
            r.account_name        AS "accountName",
            r."instanceType"      AS "instanceType",
            r.tenancy             AS "scope",
            r."reservationName"   AS "reservationName",
            r.service,
            lu.percentage,
            r.status,
            r."numberOfInstances" AS "numberOfInstances",
            lu.hours_purchased    AS "hoursPurchased",
            lu.hours_used         AS "hoursUsed",
            lu."netSavings"       AS "netSavings"
      FROM reservation r
              LEFT JOIN latest_utilization lu
                        ON lu."reservationId" = r.id
      WHERE TRUE
        ${filterQuery}
    `
    const queryWithPagination = Prisma.sql`
      ${query}
      ${orderByQuery}
      ${pagingQuery}
    `

    const reservations = await this.prisma
      .connectSlaveDB()
      .$queryRaw<ReservationItemEntity[]>(queryWithPagination)
      .catch((e) => {
        this.logger.error(e)
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return await PaginationUtils.buildRawPaginated<ReservationItemEntity>(
      this.prisma,
      reservations,
      query,
      skip,
      take,
    )
  }

  /**
   * Get all the list of reservations and
   * also aggregate reservation utilization to the reservation item
   *
   * @param orgId
   * @param input ReservationUtilizationInput
   * @returns reservation and utilization
   */
  async getUtilizationOvertimeSummary(
    orgId: number,
    input: ReservationUtilizationInput,
  ): Promise<SpendOvertimeEntity[]> {
    const { period, filter, granularity } = input
    let granularityQuery = Prisma.empty

    switch (granularity) {
      case 'DAILY':
        granularityQuery = Prisma.sql`AND rud."date" = DATE_TRUNC ('DAY', rud."date")`
        break

      case 'WEEKLY':
        granularityQuery = Prisma.sql`AND rud."date" = DATE_TRUNC ('WEEK', rud."date" + INTERVAL '1 DAY') + INTERVAL '5 DAY'`
        break

      case 'MONTHLY':
        granularityQuery = Prisma.sql`AND rud."date" = DATE_TRUNC ('MONTH', rud."date" + INTERVAL '1 MONTH') - INTERVAL '1 DAY'`
        break
    }

    const filterQuery = this.getSummaryFilterQuery(filter)

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const providerQuery = filter?.provider
      ? Prisma.sql`AND i."provider"::TEXT = ${filter?.provider}`
      : Prisma.empty

    const query = Prisma.sql`
      SELECT
        COALESCE(AVG(rud.percentage),0) AS value,
        rud."date"
      FROM
        cloud_provider_driver.reservations_utilization_daily rud
        JOIN cloud_provider_driver.reservation r
          ON r.id = rud."reservationId"
        LEFT JOIN cloud_provider_driver.integration i
          ON i.id = r."integrationId"
        ${join}
      WHERE
        ${where}
        AND rud."date" >= ${period.from}
        ${granularityQuery}
        AND rud."date" < ${period.to}
        AND i."isDeleted" = FALSE
        AND r."isDeleted" = FALSE
        ${filterQuery}
        ${providerQuery}
      GROUP BY
        rud."date"
      ORDER BY
        rud."date" ASC
    `

    const utilizationOvertimes = await this.prisma
      .connectSlaveDB()
      .$queryRaw<SpendOvertimeEntity[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return utilizationOvertimes || []
  }

  /**
   * Get all the list of reservations and
   * also aggregate reservation utilization to the each reservation item
   *
   * @param orgId
   * @param input ReservationUtilizationInput
   * @returns coverage
   */
  async getCoverageOvertime(
    orgId: number,
    input: ReservationUtilizationInput,
  ): Promise<SpendOvertimeEntity[]> {
    const { period, filter, granularity } = input

    let granularityQuery = Prisma.empty

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    if (filter?.provider === CloudProvider.AZURE) {
      const filterCoverageQuery = this.getReservationCoverageQuery(filter)
      switch (granularity) {
        case 'DAILY':
          granularityQuery = Prisma.sql`DATE_TRUNC ('DAY', arcd."date")`
          break
        case 'WEEKLY':
          granularityQuery = Prisma.sql`DATE_TRUNC ('WEEK', arcd."date")`
          break
        case 'MONTHLY':
          granularityQuery = Prisma.sql`DATE_TRUNC ('MONTH', arcd."date")`
          break
      }
      const query = Prisma.sql`
      SELECT
        COALESCE(AVG(arcd."percentage"),0) AS "value",
        ${granularityQuery} as "date"
      FROM
        cloud_provider_driver.azure_reservation_coverage_daily arcd
      WHERE
        arcd."orgId" = ${orgId}
        and arcd.date >= ${period.from}
        and arcd.date <= ${period.to}
        ${filterCoverageQuery}
      GROUP BY
        ${granularityQuery}
      ORDER BY
        ${granularityQuery} ASC
      `
      const coverageOvertime = await this.prisma
        .connectSlaveDB()
        .$queryRaw<SpendOvertimeEntity[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return coverageOvertime || []
    }

    switch (granularity) {
      case 'DAILY':
        granularityQuery = Prisma.sql`DATE_TRUNC ('DAY', rcd."date")`
        break
      case 'WEEKLY':
        granularityQuery = Prisma.sql`DATE_TRUNC ('WEEK', rcd."date")`
        break
      case 'MONTHLY':
        granularityQuery = Prisma.sql`DATE_TRUNC ('MONTH', rcd."date")`
        break
    }

    const query = Prisma.sql`
      SELECT
        COALESCE(AVG(rcd."coverageHoursPercentage"),
        0) AS value,
        ${granularityQuery} as "date"
      FROM
        cloud_provider_driver.reservations_coverage_daily rcd
        LEFT JOIN cloud_provider_driver.integration i
          ON i.id = rcd."integrationId"
        ${join}
      WHERE
        ${where}
        AND rcd."date" >= ${period.from}
        AND rcd."date" <= ${period.to}
        AND i."isDeleted" = FALSE
        AND i."provider"::TEXT = ${filter?.provider}
      GROUP BY
        ${granularityQuery}
      ORDER BY
        ${granularityQuery} ASC
      `

    const coverageOvertime = await this.prisma
      .connectSlaveDB()
      .$queryRaw<SpendOvertimeEntity[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return coverageOvertime || []
  }

  /**
   * Get a reservation by id and
   * also aggregate this reservation utilization
   * @param orgId
   * @param input
   * @returns
   */
  async getReservationDetail(orgId: number, input: ReservationDetailInput) {
    const { id } = input
    const fromDate = moment.utc().startOf('month').subtract(1, 'year').toDate()
    const toDate = moment.utc().toDate()

    const newestUtilizationByReservationIdQuery =
      this.getNewestReservationUtilizationQuery({
        from: fromDate,
        to: toDate,
      })

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    //? 1. Get and calculate utilization reservation by id
    const reservationQuery = Prisma.sql`
      SELECT
        r.id,
        r."subscriptionId",
        i."cloudIdentity",
        i.name,
        r."startDate",
        r."endDate",
        r."numberOfInstances",
        r."region",
        r."platform",
        r."tenancy",
        r."paymentType",
        r."offeringType",
        r."reservationId",
        r."upfrontFee",
        r."subscriptionStatus"
      FROM
        cloud_provider_driver.reservation r
        LEFT JOIN cloud_provider_driver.integration i
          ON r."integrationId" = i.id
        ${join}
      WHERE
        ${where}
        AND i."isDeleted" = FALSE
        AND r."isDeleted" = FALSE
        AND r.id = ${id}
    `

    //? 2. Join with the newest utilization to get the newest status
    const query = Prisma.sql`
      WITH
        reservation(
          id,
          subscription_id,
          account_id,
          account_name,
          start_date,
          end_date,
          number_of_instances,
          region,
          platform,
          tenancy,
          payment_type,
          offering_type,
          reservation_id,
          upfront_fee,
          status
        ) AS (${reservationQuery}),
        -- newest_utilization(
        --   reservation_id,
        --   hours_purchased,
        --   hours_used,
        --   net_savings,
        --   potential_savings,
        --   hours_unused,
        --   cost_for_unused_hours,
        --   max_date
        -- ) AS (
          ${newestUtilizationByReservationIdQuery}
          -- )
      SELECT
        r.id,
        r.subscription_id AS "subscriptionId",
        r.account_id AS "accountId",
        r.account_name AS "accountName",
        r.start_date AS "startDate",
        r.end_date AS "endDate",
        r.number_of_instances AS "numberOfInstances",
        r.region,
        r.platform,
        r.tenancy,
        r.payment_type AS "paymentType",
        r.offering_type AS "offeringType",
        r.reservation_id AS "reservationId",
        r.upfront_fee AS "upfrontFee",
        r.status,
        nu.hours_purchased AS "hoursPurchased",
        nu."potentialSavings" AS "potentialSavings",
        nu.hours_unused AS "hoursUnused",
        nu.hours_used AS "hoursUsed",
        nu.cost_for_unused_hours AS "costForUnusedHours"
      FROM reservation r
      LEFT JOIN
        latest_utilization nu
        ON nu."reservationId" = r.id
    `

    const reservations = await this.prisma
      // .connectSlaveDB()
      .$queryRaw<ReservationDetailEntity[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return reservations[0]
  }

  /**
   * Get RI Summary for specific orgId with some data:
   * - netSavings: total net savings for given period [from - to)
   * - utilizationPercent: latest utilization's percentage for given period [from - to)
   * @constructor
   * @param {number} orgId - tenant's orgId
   * @param {RiSummmaryArg} dto - period args
   */
  async getReservationSummary(
    orgId: number,
    dto: RiSummaryArg,
  ): Promise<ReservationSummaryEntity> {
    const { period, filter } = dto

    const filterQuery = this.getSummaryFilterQuery(filter)

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const providerQuery = filter?.provider
      ? Prisma.sql`AND i."provider"::TEXT = ${filter?.provider}`
      : Prisma.empty

    const effectiveReservationCostQuery = Prisma.sql`
    SELECT
      COALESCE(SUM(rud."totalAmortizedFee"), 0)
    FROM
      cloud_provider_driver.reservations_utilization_daily rud
      JOIN cloud_provider_driver.reservation r
        ON rud."reservationId" = r.id
      LEFT JOIN cloud_provider_driver.integration i
          ON r."integrationId" = i.id
      ${join}
    WHERE
      ${where}
      AND rud."date" >= ${period.from}
      AND i."isDeleted" = FALSE
      AND rud."date" < ${period.to}
      ${filterQuery}
      ${providerQuery}
    `

    const onDemandCostQuery = Prisma.sql`
    SELECT
      COALESCE(SUM(rud."onDemandCostOfRIHoursUsed"), 0)
    FROM
      cloud_provider_driver.reservations_utilization_daily rud
      JOIN cloud_provider_driver.reservation r
        ON rud."reservationId" = r.id
      LEFT JOIN cloud_provider_driver.integration i
        ON r."integrationId" = i.id
      ${join}
    WHERE
      ${where}
      AND i."isDeleted" = FALSE
      AND rud."date" >= ${period.from}
      AND rud."date" < ${period.to}
      ${filterQuery}
      ${providerQuery}
    `
    let riAverageCoverageQuery = Prisma.empty
    if (filter?.provider === CloudProvider.AZURE) {
      const filterCoverageQuery = this.getReservationCoverageQuery(filter)
      riAverageCoverageQuery = Prisma.sql`
      SELECT COALESCE(AVG(arcd."percentage"), 0) AS "averageCoverage"
      FROM cloud_provider_driver.azure_reservation_coverage_daily arcd
      WHERE
        arcd."orgId" = ${orgId}
        AND arcd."date" >= ${period.from}
        AND arcd."date" <= ${period.to}
        ${filterCoverageQuery}
      `
    } else {
      riAverageCoverageQuery = Prisma.sql`
      SELECT
        COALESCE(AVG(rcd."coverageHoursPercentage"),0) AS "averageCoverage"
      FROM
        cloud_provider_driver.reservations_coverage_daily rcd
        JOIN cloud_provider_driver.integration i
          ON rcd."integrationId" = i.id
        ${join}
      WHERE
        ${where}
        AND i."isDeleted" = FALSE
        AND rcd."date" >= ${period.from}
        AND rcd."date" <= ${period.to}
        ${providerQuery}
    `
    }

    const usageCostQuery = Prisma.sql`
      SELECT
        COALESCE(SUM(rud."onDemandCostOfRIHoursUsed"), 0)
      FROM
        cloud_provider_driver.reservations_utilization_daily rud
        JOIN cloud_provider_driver.reservation r
          ON rud."reservationId" = r.id
        LEFT JOIN cloud_provider_driver.integration i
          ON r."integrationId" = i.id
        ${join}
      WHERE
        ${where}
        AND i."isDeleted" = FALSE
        AND rud."date" >= ${period.from}
        AND rud."date" < ${period.to}
        ${filterQuery}
        ${providerQuery}
    `

    const unUsageCostQuery = Prisma.sql`
      SELECT
        COALESCE(SUM(rud."unusedHoursRICost"), 0)
      FROM
        cloud_provider_driver.reservations_utilization_daily rud
        JOIN cloud_provider_driver.reservation r
          ON rud."reservationId" = r.id
        LEFT JOIN cloud_provider_driver.integration i
          ON r."integrationId" = i.id
        ${join}
      WHERE
        ${where}
        AND i."isDeleted" = FALSE
        AND rud."date" >= ${period.from}
        AND rud."date" < ${period.to}
        ${filterQuery}
        ${providerQuery}`

    const query = Prisma.sql`
      SELECT
      (${effectiveReservationCostQuery}) AS "effectiveReservationCost",
      (${onDemandCostQuery}) AS "onDemandCost",
      (${usageCostQuery}) AS "usageCost",
      (${unUsageCostQuery}) AS "unUsageCost",
      (${riAverageCoverageQuery}) AS "averageCoverage"
    `

    const riSummaryResults = await this.prisma
      .$queryRaw<ReservationSummaryEntity[]>(query)
      .catch((e) => {
        this.logger.error(e)
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return {
      effectiveReservationCost:
        riSummaryResults[0].effectiveReservationCost || 0,
      onDemandCost: riSummaryResults[0].onDemandCost || 0,
      averageCoverage: riSummaryResults[0].averageCoverage || 0,
      usageCost: riSummaryResults[0].usageCost || 0,
      unUsageCost: riSummaryResults[0].unUsageCost || 0,
    }
  }
  async discoveryRIByIntegrationId(orgId: number, integrationIds?: number[]) {
    const start = moment
      .utc()
      .subtract(7, 'days')
      .startOf('day')
      .format('YYYY-MM-DD')
    const end = moment
      .utc()
      .subtract(6, 'days')
      .endOf('day')
      .format('YYYY-MM-DD')
    const integrations = await this.prisma.integration.findMany({
      where: {
        orgId,
        provider: CloudProvider.AZURE,
        id: integrationIds ? { in: integrationIds } : undefined,
      },
    })

    for (const integration of integrations) {
      switch (integration.provider) {
        case CloudProvider.AZURE: {
          try {
            const { credentials } = integration

            const decryptedCredentials = await AwsKmsUtils.decryptKey(
              credentials as CipherData,
            )

            const {
              tenantId = '',
              clientId = '',
              clientSecret = '',
              subscriptionId = '',
            } = decryptedCredentials as {
              tenantId?: string
              clientId?: string
              clientSecret?: string
              subscriptionId?: string
            }

            const azureCredentials = AzureUtils.getClientSecretCredential(
              tenantId,
              clientId,
              clientSecret,
            )

            // check integration is EA or not
            const billingClient = new BillingManagementClient(azureCredentials)

            const consumptionClient = new ConsumptionManagementClient(
              azureCredentials,
              subscriptionId,
            )

            for await (const billingAccount of billingClient.billingAccounts.list()) {
              if (
                billingAccount.properties.accountType === 'Enterprise' ||
                billingAccount.properties.accountSubType === 'Enterprise'
              ) {
                const billingProfiles = await billingClient.billingProfiles
                  .listByBillingAccount(billingAccount.name)
                  .byPage()
                  .next()
                for (const billingProfile of billingProfiles.value) {
                  const reservationsSummaries =
                    await this.getReservationSummariesEA({
                      client: consumptionClient,
                      scope: billingProfile.id,
                      grain: 'Daily',
                      options: {
                        startDate: start,
                        endDate: end,
                      },
                    })

                  const reservationOrderIds = []

                  for (const reservationSummary of reservationsSummaries) {
                    if (
                      !reservationOrderIds.includes(
                        reservationSummary.reservationOrderId,
                      )
                    ) {
                      reservationOrderIds.push(
                        reservationSummary.reservationOrderId,
                      )
                    }
                    continue
                  }

                  for (const reservationOrderId of reservationOrderIds) {
                    const reservationDetails =
                      await this.getReservationDetailsFromBillingAccount(
                        billingClient,
                        billingAccount.name,
                        reservationOrderId,
                      )

                    const purchasePrice = await this.getReservationFeeFromCur(
                      orgId,
                      reservationOrderId,
                      start,
                    )

                    if (reservationDetails.length === 0) {
                      continue
                    }

                    const reservationSubscription =
                      reservationDetails[0].billingScopeId.split(
                        'subscriptions/',
                      )[1]

                    const integration = await this.prisma.integration.findFirst(
                      {
                        where: {
                          orgId,
                          cloudIdentity: reservationSubscription,
                          provider: CloudProvider.AZURE,
                        },
                        select: {
                          id: true,
                          name: true,
                        },
                      },
                    )

                    if (!integration) {
                      continue
                    }
                    const where: Prisma.ReservationWhereUniqueInput = {
                      integrationId_subscriptionId_reservationId: {
                        integrationId: integration.id,
                        subscriptionId: reservationSubscription,
                        reservationId: reservationDetails[0].name,
                      },
                    }
                    const data: Prisma.ReservationCreateInput = {
                      integration: {
                        connect: {
                          id: integration.id,
                        },
                      },
                      subscriptionId: reservationSubscription,
                      accountId: reservationSubscription,
                      accountName: integration.name,
                      reservationName: reservationDetails[0].displayName,
                      serviceName: reservationDetails[0].reservedResourceType,
                      reservationId: reservationDetails[0].name,
                      startDate: reservationDetails[0].effectiveDateTime,
                      endDate: reservationDetails[0].expiryDateTime,
                      numberOfInstances: reservationDetails[0].quantity,
                      region: reservationDetails[0].location,
                      platform:
                        reservationDetails[0].skuDescription.split(',')[0],
                      paymentType: reservationDetails[0].billingPlan,
                      instanceFamily:
                        reservationDetails[0].sku.name || undefined,
                      instanceType: reservationDetails[0].sku.name || undefined,
                      cancellationDateTime:
                        reservationDetails[0].expiryDateTime,
                      isDeleted: false,
                      createdAt: moment.utc().toDate(),
                      updatedAt: moment.utc().toDate(),
                      availabilityZone: reservationDetails[0].location,
                      arn: reservationDetails[0].id,
                      subscriptionStatus: moment(
                        reservationDetails[0].expiryDateTime,
                      ).isAfter(moment())
                        ? 'Active'
                        : 'Expired',
                      tenancy: reservationDetails[0].appliedScopeType,
                      upfrontFee: purchasePrice,
                    }
                    const updatedData = {
                      ...data,
                    }
                    delete updatedData.startDate
                    await this.prisma.reservation.upsert({
                      where,
                      update: updatedData,
                      create: data,
                    })
                  }
                }
              } else {
                this.logger.warn('This is NOT an EA account.')
              }
            }
          } catch (e) {
            this.logger.error('Failed to discoveryRIByIntegrationId: ', e)
          }
          break
        }

        default:
          // not support yet
          break
      }
    }
  }

  async getReservationFeeFromCur(
    orgId: number,
    reservationOrderId: string,
    startDate?: string,
  ) {
    try {
      const dateQuery = startDate
        ? moment(startDate).subtract(1, 'month').startOf('month').toDate()
        : moment().subtract(1, 'month').startOf('month').toDate()

      const query = Prisma.sql`
        select "costInBillingCurrency"
        from cloud_provider_driver.azure_cost_and_usage
        where "orgId" = ${orgId}
        and date >= ${dateQuery}
        and "reservationId" like ${`%${reservationOrderId}%`}
        group by "costInBillingCurrency"
      `
      const results = await this.prisma.$queryRaw<
        { costInBillingCurrency: number }[]
      >(query)
      return results[0]?.costInBillingCurrency
    } catch (e) {
      this.logger.error('Failed getReservationFeeFromCur: ', e)
    }
  }

  async getReservationDetailsFromBillingAccount(
    client: BillingManagementClient,
    accountName: string,
    reservationOrderId: string,
    options?: ReservationsDetailsListOptionalParams,
  ) {
    try {
      const reservations = await client.reservations
        .listByReservationOrder(accountName, reservationOrderId)
        .byPage()
        .next()
      return reservations.value
    } catch (e) {
      this.logger.error('Failed getReservationDetailsFromBillingAccount: ', e)
      return []
    }
  }

  async getReservationSummariesEA({
    client,
    scope,
    grain,
    options,
  }: {
    client: ConsumptionManagementClient
    scope: string
    grain: Datagrain
    options?: ReservationsSummariesListOptionalParams
  }) {
    const reservations = await client.reservationsDetails
      .list(
        scope,
        // grain,
        options,
      )
      .byPage()
      .next()
    return reservations.value
  }

  async getReservationByBillingProfile({
    client,
    accountName,
    billingProfileName,
  }: {
    client: BillingManagementClient
    accountName: string
    billingProfileName: string
  }) {
    const reservations = await client.reservations
      .listByBillingProfile(accountName, billingProfileName)
      .byPage()
      .next()
    return reservations.value
  }

  async storeReservation(reservation: Reservation, integrationId: number) {
    try {
      const where: Prisma.ReservationWhereUniqueInput = {
        integrationId_subscriptionId_reservationId: {
          integrationId,
          subscriptionId: reservation.name,
          reservationId: reservation.id,
        },
      }
      const data: Prisma.ReservationCreateInput = {
        integration: {
          connect: {
            id: integrationId,
          },
        },
        subscriptionId: reservation.name,
        accountId: reservation.name,
        accountName: reservation.name,
        reservationName: reservation.displayName,
        serviceName: reservation.reservedResourceType,
        reservationId: reservation.name,
        startDate: reservation.effectiveDateTime,
        endDate: reservation.expiryDateTime,
        numberOfInstances: reservation.quantity,
        region: reservation.location,
        platform: reservation.skuDescription.split(',')[0],
        paymentType: reservation.billingPlan,
        instanceFamily: reservation.sku.name || undefined,
        instanceType: reservation.sku.name || undefined,
        cancellationDateTime: reservation.expiryDateTime,
        isDeleted: false,
        createdAt: moment.utc().toDate(),
        updatedAt: moment.utc().toDate(),
        availabilityZone: reservation.location,
        arn: reservation.id,
        subscriptionStatus: moment(reservation.expiryDateTime).isAfter(moment())
          ? 'Active'
          : 'Expired',
        tenancy: reservation.appliedScopeType,
      }
      await this.prisma.reservation.upsert({
        where,
        update: data,
        create: data,
      })
    } catch (e) {
      this.logger.error('Failed storeReservation: ', e)
    }
  }

  async discoveryRIUtilization(
    orgId: number,
    startDate?: string,
    endDate?: string,
  ) {
    const start = startDate
      ? moment(startDate).startOf('day').toDate()
      : moment.utc().subtract(7, 'days').startOf('day').toDate()
    const end = endDate
      ? moment(endDate).endOf('day').toDate()
      : moment.utc().endOf('day').toDate()
    try {
      const reservations = await this.prisma.reservation.findMany({
        where: {
          integration: {
            orgId,
            provider: CloudProvider.AZURE,
          },
        },
        select: {
          id: true,
          reservationId: true,
          numberOfInstances: true,
          instanceFamily: true,
          region: true,
          reservationName: true,
          arn: true,
          upfrontFee: true,
        },
      })

      for (const reservation of reservations) {
        const reservationOrder = reservation.arn
          .split('reservationOrders/')[1]
          .split('/')[0]

        const totalHoursOfReservation = reservation.numberOfInstances * 24

        const utilizationQuery = Prisma.sql`
        select
          sum(case when "unitOfMeasure" = '1 Hour' then quantity else 0 end) as "usedHour",
          date_trunc('day', date) as "startOfDate",
          sum("costInBillingCurrency") as "costInBillingCurrency"
        from cloud_provider_driver.azure_cost_and_usage acau
        where
          "orgId" = ${orgId}
          and date >= ${start}
          and date <= ${end}
          and "reservationId" is not null
          and "benefitId" like ${`%reservationOrders/${reservationOrder}%`}
        group by date_trunc('day', date)
        `
        const utilization = await this.prisma.$queryRaw<
          {
            usedHour: number
            startOfDate: string
            costInBillingCurrency: number
          }[]
        >(utilizationQuery)

        const retailPriceQuery = Prisma.sql`
        select "retailPrice"
        from cloud_provider_driver.azure_pay_as_you_go_prices apaygp
            where "armSkuName" = ${reservation.instanceFamily}
        and "armRegionName" = ${reservation.region}
        and ("skuName" not like '%Spot' AND "skuName" not like '%Low Priority')
        and "productName" not like '%Windows'
        and type = 'Consumption'
        `

        const retailPrice = await this.prisma.$queryRaw<
          {
            retailPrice: number
          }[]
        >(retailPriceQuery)

        const payAsYouGoPrice =
          retailPrice.length > 0 && retailPrice[0]?.retailPrice
            ? retailPrice[0]?.retailPrice
            : 0

        for (const item of utilization) {
          const usedHours =
            item.usedHour > totalHoursOfReservation
              ? totalHoursOfReservation
              : item.usedHour
          const unusedHours = totalHoursOfReservation - usedHours
          // in azure, month will have 730 hours, we need to calculate the hours in the day
          const daysInMonth = moment(item.startOfDate).daysInMonth()
          const hoursInADay = this.AZURE_AVG_HOURS_IN_MONTH / daysInMonth
          const purchasePerDay =
            (reservation.upfrontFee / this.AZURE_AVG_HOURS_IN_MONTH) *
            hoursInADay

          const data = {
            date: item.startOfDate,
            reservation: {
              connect: {
                id: reservation.id,
              },
            },
            usedHours,
            unusedHours,
            percentage: (usedHours / totalHoursOfReservation) * 100,
            netSavings: payAsYouGoPrice ? usedHours * payAsYouGoPrice : 0,
            potentialSavings: payAsYouGoPrice ? usedHours * payAsYouGoPrice : 0,
            onDemandCostOfRIHoursUsed: payAsYouGoPrice
              ? usedHours * payAsYouGoPrice
              : 0,
            unusedHoursRICost: payAsYouGoPrice
              ? unusedHours * payAsYouGoPrice
              : 0,
            totalAmortizedFee: purchasePerDay,
            status: 'Active',
          }

          await this.prisma.reservationsUtilizationDaily.upsert({
            where: {
              reservationId_date: {
                reservationId: reservation.id,
                date: moment(item.startOfDate).toDate(),
              },
            },
            update: data,
            create: data,
          })
        }
      }
    } catch (e) {
      this.logger.error('Failed discoveryRIUtilization: ', e)
    }
  }

  async discoveryRICoverage(
    orgId: number,
    startDate?: string,
    endDate?: string,
  ) {
    const SUPPORTED_METER_CATEGORIES = [
      'Virtual Machines',
      'SQL Managed Instance',
      'Storage',
      'Azure App Service',
    ]
    const MAP_RESERVATION_METER_CATEGORY_TO_SERVICE_NAME: {
      [key: string]: string
    } = {
      'Virtual Machines': 'VirtualMachines',
      'SQL Managed Instance': 'SqlDatabases',
      Storage: 'Storage',
      'Azure App Service': 'AppService',
    }

    const start = startDate
      ? moment.utc(startDate).startOf('day').toDate()
      : moment.utc().subtract(7, 'days').startOf('day').toDate()
    const end = endDate
      ? moment.utc(endDate).endOf('day').toDate()
      : moment.utc().endOf('day').toDate()

    const reservationsQuery = Prisma.sql`
    select sum(rud."onDemandCostOfRIHoursUsed") as "ondemandRICost", 
      date_trunc('day', date) as "date",
       r."serviceName"
      from cloud_provider_driver.reservations_utilization_daily rud
      right join cloud_provider_driver.reservation r on rud."reservationId" = r.id
      right join cloud_provider_driver.integration i on r."integrationId" = i.id
      where i."orgId" = ${orgId}
      and i.provider = 'AZURE'
      and date >= ${start}
      and date <= ${end}
      group by date_trunc('day', date),r."serviceName"
    `
    const reservations = await this.prisma.$queryRaw<
      {
        ondemandRICost: number
        date: string
        serviceName: string
      }[]
    >(reservationsQuery)

    const reservationMap = new Map<string, number>()
    for (const reservation of reservations) {
      reservationMap.set(
        `${moment.utc(reservation.date).format('YYYY-MM-DD')}-${
          reservation.serviceName
        }`,
        reservation.ondemandRICost,
      )
    }

    const onDemandQuery = Prisma.sql`
          select sum("costInBillingCurrency") as "costInBillingCurrency",
            date_trunc('day', date) as "startOfDate",
            "meterCategory"
          from cloud_provider_driver.azure_cost_and_usage acau
          where acau."orgId" = ${orgId}
          and date >= ${start}
          and date <= ${end}
          and "meterCategory" in (${Prisma.join(SUPPORTED_METER_CATEGORIES)})
          and "pricingModel" = 'OnDemand'
          group by "startOfDate", "meterCategory"
        `
    const onDemandCostResults = await this.prisma.$queryRaw<
      {
        costInBillingCurrency: number
        startOfDate: string
        meterCategory: string
      }[]
    >(onDemandQuery)

    for (const result of onDemandCostResults) {
      let totalReservationCost =
        reservationMap.get(
          `${moment.utc(result.startOfDate).format('YYYY-MM-DD')}-${
            MAP_RESERVATION_METER_CATEGORY_TO_SERVICE_NAME[result.meterCategory]
          }`,
        ) || 0

      const percentage =
        totalReservationCost < result.costInBillingCurrency
          ? (totalReservationCost / result.costInBillingCurrency) * 100
          : 100
      const item = {
        totalReservationCost,
        percentage,
        serviceName:
          MAP_RESERVATION_METER_CATEGORY_TO_SERVICE_NAME[
            result.meterCategory
          ] || 'Unknown',
        date: result.startOfDate,
        ...result,
      }
      await this.prisma.azureReservationCoverageDaily.upsert({
        where: {
          orgId_date_serviceName: {
            orgId,
            date: moment(item.startOfDate).toDate(),
            serviceName: item.serviceName,
          },
        },
        update: {
          totalReservationCost,
          percentage,
          totalOnDemandCost: result.costInBillingCurrency,
        },
        create: {
          orgId,
          date: moment(item.startOfDate).toDate(),
          totalReservationCost,
          percentage,
          totalOnDemandCost: result.costInBillingCurrency,
          serviceName: item.serviceName,
        },
      })
    }
  }
}
