import { PrismaService } from '@modules/prisma/prisma.service'
import { BadRequestException, Injectable } from '@nestjs/common'
import {
  PaginatedSavingsPlanEntity,
  SavingsPlanEntity,
} from './entities/savings-plan.entity'
import { SavingsPlanDetailEntity } from './entities/savings-plan-detail.entity'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { CloudProvider, Prisma, ReportGranularityType } from '@prisma/client'
import { SavingsPlanFindManyArg } from './dto/savings-plan-find-many-arg.dto'
import { SavingsPlanFindOneArg } from './dto/savings-plan-find-one.dto'
import { DateRange } from '@common/entities/date-range.entity'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SavingsPlanSummaryEntity } from './entities/savings-plan-summary.entity'
import {
  SavingsPlanFilter,
  SavingsPlanSummaryInput,
} from './dto/savings-plan-summary.dto'
import { SavingsPlanOvertimeArg } from './dto/savings-plan-overtime.dto'
import { SpendOvertimeEntity } from '@common/entities/spend-overtime.entity'
import { IntegrationUtils } from '@utils'

@Injectable()
export class SavingsPlanService {
  constructor(private readonly prisma: PrismaService) {}
  static utilizationQuery(period: DateRange) {
    return Prisma.sql`
      SELECT
        spu."savingsPlanId",
        COALESCE(SUM(spu."netSavings"), 0),
        COALESCE(SUM(spu."usedCommitment"), 0),
        MAX(spu.date)
      FROM
        cloud_provider_driver.savings_plan_utilization_daily spu
      WHERE
        spu."savingsPlanId" IN (SELECT id FROM saving_plan)
        AND spu."date" >= ${period.from}
        AND spu."date" < ${period.to}
      GROUP BY spu."savingsPlanId"
    `
  }

  /**
   * List all undeleted savings plans for specific orgId with some data:
   * - netSavings: total net savings for given period [from - to)
   * - utilizationPercent: latest utilization's percentage for given period [from - to)
   * @constructor
   * @param {number} orgId - tenant's orgId
   * @param {SavingsPlanFindManyArg} dto - period, pagination and order args
   */

  private getFilterQuery = (filter: SavingsPlanFilter): Prisma.Sql => {
    const savingsPlanFilterId = filter?.id
      ? Prisma.sql([`AND sp.id = ${filter?.id}`])
      : Prisma.empty

    const typesFilter = filter?.types?.length
      ? Prisma.sql([`AND sp."type" IN ('${filter.types.join(`','`)}')`])
      : Prisma.empty

    const accountIdsFilter = filter?.integrationId?.length
      ? Prisma.sql([`AND i.id IN ('${filter.integrationId.join(`','`)}')`])
      : Prisma.empty

    const instanceTypesFilter = filter?.instanceTypes?.length
      ? Prisma.sql([
          `AND sp."instanceFamily" IN ('${filter.instanceTypes.join(`','`)}')`,
        ])
      : Prisma.empty

    const statusFilter = filter?.status?.length
      ? Prisma.sql([`AND sp."state" IN ('${filter.status.join(`','`)}')`])
      : Prisma.empty

    const providerFilter = filter?.provider
      ? Prisma.sql`AND i."provider"::TEXT = ${filter.provider}`
      : Prisma.empty

    let identity = filter?.search
      ? Prisma.sql`AND sp."identity" ILIKE '%' || ${filter.search} || '%'`
      : Prisma.empty

    if (filter?.provider === CloudProvider.AZURE) {
      identity = filter?.search
        ? Prisma.sql`AND sp."name" ILIKE '%' || ${filter.search} || '%'`
        : Prisma.empty
    }

    return Prisma.sql`
      ${identity} ${savingsPlanFilterId} ${typesFilter} ${accountIdsFilter} ${instanceTypesFilter} ${statusFilter} ${providerFilter}
      `
  }

  private buildCoverageGranularitySelectQuery({
    granularity,
  }: {
    granularity: ReportGranularityType
  }): Prisma.Sql {
    let query = Prisma.empty

    switch (granularity) {
      case 'DAILY':
        query = Prisma.sql`date_trunc('day',spcd."date")`
        break
      case 'WEEKLY':
        query = Prisma.sql`date_trunc('week',spcd."date")`
        break
      case 'MONTHLY':
        query = Prisma.sql`date_trunc('month',spcd."date")`
        break
    }

    return query
  }

  private getGranularityQuery = ({
    table,
    granularity,
  }: {
    table: 'spud' | 'spcd'
    granularity: ReportGranularityType
  }) => {
    let granularityQuery = Prisma.empty

    switch (granularity) {
      case 'DAILY':
        granularityQuery = Prisma.sql([
          `AND ${table}."date" = DATE_TRUNC ('DAY', ${table}."date")`,
        ])
        break

      case 'WEEKLY':
        granularityQuery = Prisma.sql([
          `AND ${table}."date" = DATE_TRUNC ('WEEK', ${table}."date" + INTERVAL '1 DAY') + INTERVAL '5 DAY'`,
        ])
        break

      case 'MONTHLY':
        granularityQuery = Prisma.sql([
          `AND ${table}."date" = DATE_TRUNC ('MONTH', ${table}."date" + INTERVAL '1 MONTH') - INTERVAL '1 DAY'`,
        ])
        break
    }
    return granularityQuery
  }

  async list(
    orgId: number,
    dto: SavingsPlanFindManyArg,
  ): Promise<PaginatedSavingsPlanEntity> {
    const { period, skip, take, orderBy, isFetchAll, filter } = dto

    const filterQuery = this.getFilterQuery(filter)

    const { where, join } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const savingsPlanQuery = Prisma.sql`
      SELECT
        sp.id,
        sp."identity",
        sp."type",
        sp."instanceFamily",
        sp.commitment,
        sp."state",
        sp."cores",
        sp."memory",
        sp."disks",
        sp."gpus",
        sp."isAutoRenew",
        sp."region",
        sp."name",
        i.name,
        i."cloudIdentity"
      FROM cloud_provider_driver.savings_plan sp
        LEFT JOIN cloud_provider_driver.integration i ON i.id = sp."integrationId"
        ${join}
      WHERE
        ${where}
        AND sp."isDeleted" = FALSE
        AND i."isDeleted" = FALSE
        AND sp."start" < ${period.to}
      ${filterQuery}
    `

    const utilizationQuery = SavingsPlanService.utilizationQuery(period)

    const pagingQuery = isFetchAll
      ? Prisma.empty
      : Prisma.sql`OFFSET ${skip} LIMIT ${take}`

    const query = Prisma.sql`
      WITH
        saving_plan(
          id,
          identity,
          type,
          "instanceFamily",
          commitment,
          state,
          "cores",
          "memory",
          "disks",
          "gpus",
          "isAutoRenew",
          "region",
          "displayName",
          "integrationName",
          "integrationId"
        ) AS (${savingsPlanQuery}),
        utilization(sp_id, net_savings, used_commitment, date) AS (${utilizationQuery})
      SELECT
        COALESCE(spu.percentage, 0) AS "utilizationPercent",
        sp.*,
        u.net_savings AS "netSavings"
      FROM saving_plan sp
      LEFT JOIN utilization u ON u.sp_id = sp.id
      LEFT JOIN
        cloud_provider_driver.savings_plan_utilization_daily spu
        ON spu."savingsPlanId" = sp.id AND spu."date" = u.date
      WHERE
        u."net_savings" IS NOT NULL
    `
    const queryWithPagination = Prisma.sql`
      ${query}
      ${Prisma.sql([`ORDER BY "${orderBy.field}" ${orderBy.direction}`])}
      ${pagingQuery}
    `
    const savingsPlans = await this.prisma
      .connectSlaveDB()
      .$queryRaw<SavingsPlanEntity[]>(queryWithPagination)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    const paginatedSavingsPlans =
      await PaginationUtils.buildRawPaginated<SavingsPlanEntity>(
        this.prisma,
        savingsPlans,
        query,
        skip,
        take,
      )

    return paginatedSavingsPlans
  }

  /**
   * List a savings plans for specific orgId with some data:
   * - netSavings: total net savings for given period [from - to)
   * - utilizationPercent: latest utilization's percentage for given period [from - to)
   * @constructor
   * @param {number} orgId - tenant's orgId
   * @param {SavingsPlanFindManyArg} dto - period, pagination and order args
   */
  async getOneById(
    orgId: number,
    dto: SavingsPlanFindOneArg,
  ): Promise<SavingsPlanDetailEntity> {
    const { id, period } = dto

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const savingsPlanQuery = Prisma.sql`
      SELECT
        sp.id,
        sp."identity",
        sp."type",
        sp."instanceFamily",
        sp.commitment,
        sp."state",
        sp."start",
        sp."end",
        sp.region,
        sp."paymentOption",
        sp."upfrontPaymentAmount",
        sp."recurringPaymentAmount",
        sp."termDurationInSeconds",
        sp."name",
        i.name,
        i."cloudIdentity",
        i."provider"
      FROM cloud_provider_driver.savings_plan sp
        LEFT JOIN cloud_provider_driver.integration i
          ON i.id = sp."integrationId"
        ${join}
      WHERE
        ${where}
        AND sp."isDeleted" = FALSE
        AND i."isDeleted" = FALSE
        AND sp.id = ${id}
    `

    const utilizationQuery = SavingsPlanService.utilizationQuery(period)

    const query = Prisma.sql`
      WITH
        saving_plan(
          id,
          identity,
          type,
          "instanceFamily",
          commitment,
          state,
          start,
          "end",
          region,
          "paymentOption",
          "upfrontPaymentAmount",
          "recurringPaymentAmount",
          "termDurationInSeconds",
          "displayName",
          "integrationName",
          "integrationId",
          "provider"
        ) AS (${savingsPlanQuery}),
        utilization(sp_id, net_savings, used_commitment, date) AS (${utilizationQuery})
      SELECT
        COALESCE(spu.percentage, 0) AS "utilizationPercent",
        sp.*,
        COALESCE(u.net_savings, 0) AS "netSavings",
        COALESCE(u.used_commitment, 0) AS "currentCommitment"
      FROM saving_plan sp
      LEFT JOIN utilization u ON u.sp_id = sp.id
      LEFT JOIN
        cloud_provider_driver.savings_plan_utilization_daily spu
        ON spu."savingsPlanId" = sp.id AND spu."date" = u.date
    `

    const savingsPlans = await this.prisma
      .connectSlaveDB()
      .$queryRaw<SavingsPlanDetailEntity[]>(query)
      .catch((e) => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    if (!savingsPlans.length) {
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_NO_DATA)
    }

    return savingsPlans[0]
  }

  async getSummary(
    orgId: number,
    input: SavingsPlanSummaryInput,
  ): Promise<SavingsPlanSummaryEntity> {
    const { period, filter } = input

    const filterQuery = this.getFilterQuery(filter)

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const totalNetSavingsQuery = Prisma.sql`
      SELECT
        COALESCE(SUM(spu."netSavings"), 0) AS "totalNetSavings"
      FROM cloud_provider_driver.savings_plan_utilization_daily AS spu
        LEFT JOIN cloud_provider_driver.savings_plan AS sp
          ON sp.id = spu."savingsPlanId"
        LEFT JOIN cloud_provider_driver.integration AS i
          ON sp."integrationId" = i.id
        ${join}
      WHERE
        ${where} AND
        sp."isDeleted" = FALSE AND
        i."isDeleted" = FALSE AND
        spu."date" >= ${period.from} AND
        spu."date" < ${period.to}
        ${filterQuery}
    `

    const totalPurchasesQuery = Prisma.sql`
      SELECT
        COALESCE(SUM(spu."purchase"), 0) AS "totalPurchases"
      FROM cloud_provider_driver.savings_plan_utilization_daily AS spu
        LEFT JOIN cloud_provider_driver.savings_plan AS sp
          ON sp.id = spu."savingsPlanId"
        LEFT JOIN cloud_provider_driver.integration AS i
          ON sp."integrationId" = i.id
        ${join}
      WHERE
        ${where} AND
        sp."isDeleted" = FALSE AND
        i."isDeleted" = FALSE AND
        spu."date" >= ${period.from} AND
        spu."date" < ${period.to}
        ${filterQuery}
    `

    const onDemandCostQuery = Prisma.sql`
      SELECT
        COALESCE(SUM(spu."onDemandCostEquivalent"), 0) AS "onDemand"
      FROM cloud_provider_driver.savings_plan_utilization_daily AS spu
        LEFT JOIN cloud_provider_driver.savings_plan AS sp
          ON sp.id = spu."savingsPlanId"
        LEFT JOIN cloud_provider_driver.integration AS i
          ON sp."integrationId" = i.id
        ${join}
      WHERE
        ${where} AND
        sp."isDeleted" = FALSE AND
        i."isDeleted" = FALSE AND
        spu."date" >= ${period.from} AND
        spu."date" < ${period.to}
        ${filterQuery}
    `

    const netSavingsQuery = Prisma.sql`
      SELECT
        COALESCE(SUM(spu."onDemandCostEquivalent") - SUM(spu."netSavings") , 0) AS "savingsPlanSpend"
      FROM cloud_provider_driver.savings_plan_utilization_daily AS spu
        LEFT JOIN cloud_provider_driver.savings_plan AS sp
          ON sp.id = spu."savingsPlanId"
        LEFT JOIN cloud_provider_driver.integration AS i
          ON sp."integrationId" = i.id
        ${join}
      WHERE
        ${where} AND
        sp."isDeleted" = FALSE AND
        i."isDeleted" = FALSE AND
        spu."date" >= ${period.from} AND
        spu."date" < ${period.to}
        ${filterQuery}
    `
    const providerQuery = filter?.provider
      ? Prisma.sql`AND i."provider"::TEXT = ${filter?.provider}`
      : Prisma.empty

    const spAverageCoverageQuery = Prisma.sql`
      SELECT
        COALESCE(avg(spcd."coveragePercentage"),0) AS "averageCoverage"
      FROM
        cloud_provider_driver.savings_plan_coverage_daily spcd
        LEFT JOIN cloud_provider_driver.integration i
          ON spcd."integrationId" = i.id
        ${join}
      WHERE
        ${where}
        AND i."isDeleted" = FALSE
        AND spcd."date" >= ${period.from}
        AND spcd."date" < ${period.to}
        ${providerQuery}
    `

    const query = Prisma.sql`
      SELECT
      (
        ${netSavingsQuery}
      ) AS "savingsPlanSpend",
      (
        ${totalPurchasesQuery}
      ) AS "totalPurchases",
      (
        ${onDemandCostQuery}
      ) AS "onDemand",
      (
        ${totalNetSavingsQuery}
      ) AS "totalNetSavings",
      (
        ${spAverageCoverageQuery}
      ) AS "averageCoverage"
    `

    const savingsPlansSummary = await this.prisma
      .connectSlaveDB()
      .$queryRaw<SavingsPlanSummaryEntity[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    if (filter?.provider === CloudProvider.AZURE) {
      return {
        ...savingsPlansSummary[0],
        savingsPlanSpend: savingsPlansSummary[0].totalPurchases,
        totalNetSavings:
          savingsPlansSummary[0].onDemand -
          savingsPlansSummary[0].totalPurchases,
      }
    }
    return savingsPlansSummary[0]
  }

  async utilizationOvertime(
    orgId: number,
    input: SavingsPlanOvertimeArg,
  ): Promise<SpendOvertimeEntity[]> {
    const { period, filter, granularity } = input

    const filterQuery = this.getFilterQuery(filter)

    const { where, join } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const query = Prisma.sql`
      SELECT
        spud."date",
        AVG(spud.percentage) AS value
      FROM
        cloud_provider_driver.savings_plan sp
        LEFT JOIN cloud_provider_driver.integration i ON i.id = sp."integrationId"
        LEFT JOIN cloud_provider_driver.savings_plan_utilization_daily spud ON spud."savingsPlanId" = sp.id
        ${join}
      WHERE
        ${where}
        AND spud."date" >= ${period.from}
        AND spud."date" < ${period.to}
        ${this.getGranularityQuery({
          table: 'spud',
          granularity,
        })}
        AND i."isDeleted" = FALSE
        AND sp."isDeleted" = FALSE
        ${filterQuery}
      GROUP BY
        spud."date"
      ORDER BY
        spud."date" ASC
    `

    const utilizationOvertimes = await this.prisma
      .connectSlaveDB()
      .$queryRaw<SpendOvertimeEntity[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
    return utilizationOvertimes
  }

  // need to update later if needed, until now FE still not show this
  async coverageOvertime(
    orgId: number,
    input: SavingsPlanOvertimeArg,
  ): Promise<SpendOvertimeEntity[]> {
    const { filter, period, granularity } = input
    const filterQuery = this.getFilterQuery(filter)

    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const coverageQuery = Prisma.sql`
      SELECT
        ${this.buildCoverageGranularitySelectQuery({ granularity })} as "date",
        AVG(spcd."coveragePercentage") AS value
      FROM  cloud_provider_driver.savings_plan_coverage_daily spcd 
        LEFT JOIN cloud_provider_driver.integration i ON spcd."integrationId" = i.id
        ${join}
      WHERE
        ${where}
        AND spcd."date" >= ${period.from}
        AND spcd."date" < ${period.to}
        AND i."isDeleted" = FALSE
        ${filterQuery}
      GROUP BY
        ${this.buildCoverageGranularitySelectQuery({ granularity })}
      ORDER BY
        ${this.buildCoverageGranularitySelectQuery({ granularity })} ASC
    `

    const coverageOvertimes = await this.prisma
      // .connectSlaveDB()
      .$queryRaw<SpendOvertimeEntity[]>(coverageQuery)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return coverageOvertimes
  }

  async getTotalNetSavings(orgId: number, period: DateRange): Promise<number> {
    const { join, where } =
      IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const query = Prisma.sql`
      SELECT
        sum(spud."netSavings")
      FROM
        cloud_provider_driver.savings_plan sp
        JOIN cloud_provider_driver.savings_plan_utilization_daily spud ON spud."savingsPlanId" = sp.id
        LEFT JOIN cloud_provider_driver.integration i ON i.id = sp."integrationId"
        ${join}
      WHERE
        ${where}
        AND sp."isDeleted" = FALSE
        AND spud."date" >= ${period.from}
        AND spud."date" < ${period.to}
    `
    const netSavings = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ sum: number }[]>(query)
    return netSavings[0]?.sum || 0
  }
}
