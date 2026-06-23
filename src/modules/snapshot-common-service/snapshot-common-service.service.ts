import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import moment from 'moment'

import {
  CloudProvider,
  Integration,
  IntegrationType,
  Prisma,
  TagType,
} from '@prisma/client'
import { DateRange } from '@common/entities/date-range.entity'
import { ResourceDrilldownTypeEnum } from '@common/constants/resource-drilldown-seed.constant'
import { ErrorMessage } from '@common/constants/error-message.constant'

import { PrismaService } from '@modules/prisma/prisma.service'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

import { CommonServiceCostDailyEntity } from './entities/common-service.entity'
import { CommonServiceNamespaceCostDailyEntity } from './entities/common-service-namespace.entity'
import { CommonServicePodCostDailyEntity } from './entities/common-service-pod.entity'
import { CommonServiceRecommendationEntity } from './entities/common-service-recommendation.entity'
import {
  COMMON_SERVICE_MAPPING_MODEL,
  COMMON_SERVICE_NAMESPACE_MAPPING_MODEL,
  COMMON_SERVICE_POD_MAPPING_MODEL,
  SharedService,
} from '@modules/shared/shared.service'
import { CommonServiceAvgAndStandardDeviationEntity } from './entities/common-service-avg-and-standard-deviation.entity'
import { DATE_FORMAT } from '@common/constants/time.constant'
import {
  CostExplorerClient,
  Expression,
  GetCostAndUsageCommand,
  GetCostAndUsageCommandInput,
  GetCostAndUsageCommandOutput,
  ResultByTime,
} from '@aws-sdk/client-cost-explorer'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { IntegrationUtils, Time } from '../../utils'
import ProductUtils from '@utils/product.utils'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { ScopeFilterType } from '@common/types/scope-filter'
import _ from 'lodash'
import { ProductTypeEnum } from '@common/enums/product-type.enum'
import CommonServiceUtils from '@utils/common-service.utils'
import { Sql } from '@prisma/client/runtime'

@Injectable()
export class SnapshotCommonServiceService {
  private readonly DEFAULT_DELTA_CONTROL_LIMIT = 3
  private readonly COST_ANOMALIES_MIN_WINDOW_SIZE = 7
  private readonly COST_ANOMALIES_MAX_WINDOW_SIZE = 30
  private readonly COST_MAX_MONTH_WINDOW_SIZE = 6
  private readonly COST_DAY_WINDOW_SIZE = 4
  private readonly logger = new Logger(SnapshotCommonServiceService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly sharedModuleService: SharedService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  public async findAllAWSIntegrationsForPerspective(
    orgId: number,
  ): Promise<Integration[]> {
    let integration: Integration[]
    try {
      integration = await this.prisma.integration.findMany({
        where: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          provider: CloudProvider.AWS,
          isConnected: true, // avoid error when get credentials return null
          parentId: null,
          integrationType: IntegrationType.MASTER,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    return integration
  }

  sumMultipleNetUnblendedAWSCostExplorer(
    initList: ResultByTime[],
    costFromAWS: GetCostAndUsageCommandOutput,
  ) {
    if (initList.length === 0) {
      initList.push(...costFromAWS.ResultsByTime)
    } else {
      // merge cost from currentCostFromAWS and prevCostResponse
      initList.forEach((item, index) => {
        item.Total.NetUnblendedCost.Amount = (
          Number.parseFloat(item.Total.NetUnblendedCost.Amount) +
          Number.parseFloat(
            costFromAWS.ResultsByTime[index].Total.NetUnblendedCost.Amount,
          )
        ).toString()
      })
    }
    return initList
  }

  sumMultipleUnblendedAWSCostExplorer(
    initList: ResultByTime[],
    costFromAWS: GetCostAndUsageCommandOutput,
  ) {
    if (initList.length === 0) {
      initList.push(...costFromAWS.ResultsByTime)
    } else {
      // merge cost from currentCostFromAWS and prevCostResponse
      initList.forEach((item, index) => {
        item.Total.UnblendedCost.Amount = (
          Number.parseFloat(item.Total.UnblendedCost.Amount) +
          Number.parseFloat(
            costFromAWS.ResultsByTime[index].Total.UnblendedCost.Amount,
          )
        ).toString()
      })
    }
    return initList
  }

  buildCostParamForAWS(
    rules: {
      type: string
      values: string[]
    }[],
  ): Expression {
    // rules must exludes provider type
    rules = rules.filter((rule) => rule.type !== ScopeTypeEnum.PROVIDER)

    const initialValue = {
      And: [],
    }

    const query = initialValue
    if (rules.length === 1) {
      return {
        Dimensions: {
          Key: rules[0].type,
          Values: rules[0].values,
        },
      }
    }

    for (const rule of rules) {
      query.And.push({
        Dimensions: {
          Key: rule.type,
          Values: rule.values,
        },
      })
    }

    return query
  }

  private async calculateCostFromAWSConsole(
    rules: { type: string; values: string[] }[],
    orgId: number,
    period: DateRange,
  ): Promise<{
    unblendedCost: ResultByTime[]
    netUnblendedCost: ResultByTime[]
  }> {
    const currentPeriodParams = {
      from: moment.utc(period.from).format('YYYY-MM-DD'),
      to: moment.utc(period.to).format('YYYY-MM-DD'),
    }

    let unblendedCost: ResultByTime[] = []
    let netUnblendedCost: ResultByTime[] = []
    const filters = this.buildCostParamForAWS(rules)

    const getNetUnblendedCostParams: GetCostAndUsageCommandInput = {
      TimePeriod: {
        Start: currentPeriodParams.from,
        End: currentPeriodParams.to,
      },
      Granularity: 'DAILY',
      Metrics: ['NetUnblendedCost'],
      Filter: filters,
    }

    const getUnblendedCostParams: GetCostAndUsageCommandInput = {
      TimePeriod: {
        Start: currentPeriodParams.from,
        End: currentPeriodParams.to,
      },
      Granularity: 'DAILY',
      Metrics: ['UnblendedCost'],
      Filter: filters,
    }

    const integrations = await this.findAllAWSIntegrationsForPerspective(orgId)

    for (const integration of integrations) {
      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )

      const client = new CostExplorerClient({
        region: AwsRegionsEnum.SINGAPORE,
        credentials: credentials,
      })
      const netUnblendedCostCommand = new GetCostAndUsageCommand(
        getNetUnblendedCostParams,
      )
      const unblendedCostCommand = new GetCostAndUsageCommand(
        getUnblendedCostParams,
      )

      try {
        const netUnblendedCostResponse = await client.send(
          netUnblendedCostCommand,
        )

        const unblendedCostResponse = await client.send(unblendedCostCommand)

        unblendedCost = this.sumMultipleUnblendedAWSCostExplorer(
          unblendedCost,
          unblendedCostResponse,
        )

        netUnblendedCost = this.sumMultipleNetUnblendedAWSCostExplorer(
          netUnblendedCost,
          netUnblendedCostResponse,
        )
      } catch (err) {
        Logger.error(
          '🚀 ~ getUnblendedCostParams ~ integrations.forEach ~ err:',
          err,
        )
      }
    }
    return { unblendedCost, netUnblendedCost }
  }

  async getCommonServicesName(
    orgId: number,
    commonServiceIds: number,
  ): Promise<{ name: string } | null> {
    const query = Prisma.sql`
      SELECT cs."name"
      FROM platform_iam."CommonService" cs
      WHERE cs."organizationId" = ${orgId}
      AND cs."isDeleted" = FALSE
      AND cs."type" = 'SERVICES'
      AND cs.id  = ${commonServiceIds}
    `

    const result = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ name: string }[]>(query)

    return result.length > 0 ? result[0] : null
  }

  async listAllServicesCommonService(
    orgId: number,
    commonServiceIds: number[],
  ): Promise<
    {
      id: number
      rules: {
        type: string
        values: string[]
      }[]
    }[]
  > {
    const commonServiceIdsQuery =
      commonServiceIds.length > 0
        ? Prisma.sql`AND cs.id IN (${Prisma.join(commonServiceIds)})`
        : Prisma.empty

    const query = Prisma.sql`
      SELECT cs.id AS "commonServiceId",
      pfr."type" ,
      pfr."values"
      FROM platform_iam."CommonService" cs
      LEFT JOIN platform_iam."ProductFilterScope" pfs
      ON pfs."commonServiceId" = cs.id
      LEFT JOIN platform_iam."ProductFilterRule" pfr
      ON pfs.id = pfr."productFilterScopeId"
      WHERE cs."isDeleted" = FALSE
      AND cs."organizationId" = ${orgId}
      AND (cs."type" = 'SERVICE'
        OR cs."type" = 'TAX')
      ${commonServiceIdsQuery}
    `
    const commonServicesQueryResults: {
      commonServiceId: number
      type: string
      values: string[] | number[]
    }[] = await this.prisma
      .connectSlaveDB()
      .$queryRaw<
        {
          commonServiceId: number
          type: string
          values: string[] | number[]
        }[]
      >(query)
      .catch((err) => {
        this.logger.error(
          `Error listAllServicesCommonService:>> ${err}`,
          err?.stack,
        )
        throw new InternalServerErrorException(
          err,
          ErrorMessage.DATABASE_QUERY_ERROR,
        )
      })

    // convert commonServicesQueryResults to object
    const commonServicesList: {
      id: number
      rules: {
        type: string
        values: string[]
      }[]
    }[] = commonServicesQueryResults.reduce((acc, item) => {
      const index = acc.findIndex((i) => i.id === item.commonServiceId)
      if (index === -1) {
        acc.push({
          id: item.commonServiceId,
          rules: [{ type: item.type, values: item.values }],
        })
      } else {
        acc[index].rules.push({ type: item.type, values: item.values })
      }
      return acc
    }, [])
    return commonServicesList
  }

  async syncServicesCommonServiceDailyCost(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
    dateRange?: DateRange,
  ) {
    let fromDate = moment.utc().startOf('month').toDate()

    if (moment.utc().date() === 1) {
      fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
    }
    let commonServicesObjList: {
      id: number
      rules: {
        type: string
        values: string[]
      }[]
    }[] = []

    commonServicesObjList = await this.listAllServicesCommonService(
      orgId,
      commonServiceIds,
    )

    if (!commonServicesObjList?.length) {
      return
    }

    const isSyncFirstTime = !(await this.prisma.costDailyByProduct.findFirst({
      where: {
        orgId,
        productId: {
          in: commonServiceIds?.length ? commonServiceIds : undefined,
        },
      },
    }))

    if (isSyncHistory || isSyncFirstTime) {
      fromDate = moment
        .utc()
        .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
        .startOf('month')
        .toDate()
    }

    const today = moment.utc().endOf('day').toDate()

    dateRange = {
      from: dateRange?.from || fromDate,
      to: dateRange?.to && dateRange?.to < today ? dateRange?.to : today,
    }
    const resourceCosts: CommonServiceCostDailyEntity[] = []

    for (const commonService of commonServicesObjList) {
      const commonServiceId = commonService.id
      const { unblendedCost, netUnblendedCost } =
        await this.calculateCostFromAWSConsole(
          commonService.rules,
          orgId,
          dateRange,
        )

      this.logger.log({
        describe: 'calculateCostFromAWSConsoleFromCommonServices',
        commonServiceId,
        orgId,
        dateRange,
        unblendedCost: unblendedCost.length,
        netUnblendedCost: netUnblendedCost.length,
      })

      if (
        unblendedCost.length > 0 &&
        netUnblendedCost.length > 0 &&
        unblendedCost.length === netUnblendedCost.length
      ) {
        for (let i = 0; i < unblendedCost.length; i++) {
          // The result from AWS already sorted by date
          const cost = Number.parseFloat(
            netUnblendedCost[i].Total.NetUnblendedCost.Amount,
          )
          const onDemandCost = Number.parseFloat(
            unblendedCost[i].Total.UnblendedCost.Amount,
          )
          resourceCosts.push({
            commonServiceId,
            cost,
            onDemandCost,
            // convert date to 2024-02-09 00:00:00.000
            date: moment.utc(unblendedCost[i].TimePeriod.Start).toDate(),
            provider: CloudProvider.AWS,
            resourceDrilldownId: null,
            resourceDrilldownType: null,
          })
        }
      }
    }

    const commonServiceObj: Record<
      string,
      Prisma.CostDailyByCommonServiceCreateInput
    > = resourceCosts.reduce((result, resourceCost) => {
      const key = `${resourceCost.commonServiceId}${moment
        .utc(resourceCost.date)
        .format(DATE_FORMAT.DATE)}`

      // TODO: Almost of cost is clone from sync common service daily cost
      // TODO: NOT support these type of costs
      const computeCost = result[key]?.computeCost || 0
      const storageCost = result[key]?.storageCost || 0
      const networkCost = result[key]?.networkCost || 0
      const paasCost = result[key]?.paasCost || 0
      const restCost = result[key]?.restCost || 0
      //----

      const currentResourceTrueCost = resourceCost?.cost || 0
      const existedResourceTrueCost = result[key]?.actualCostInUsd || 0

      const actualCostInUsd = currentResourceTrueCost + existedResourceTrueCost

      const currentResourceOnDemandCost =
        resourceCost?.onDemandCost || currentResourceTrueCost

      const existedResourceOnDemandCost = result[key]?.onDemandCostInUsd || 0

      const onDemandCostInUsd =
        currentResourceOnDemandCost + existedResourceOnDemandCost ||
        actualCostInUsd

      const newRecord: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateInput
      > = {
        [key]: {
          orgId,
          commonServiceId: resourceCost.commonServiceId,
          actualCostInUsd,
          onDemandCostInUsd,
          potentialSaving: 0,
          computeCost,
          storageCost,
          networkCost,
          paasCost,
          restCost,
          date: moment.utc(resourceCost.date).toDate(),
          currencyUnit: CurrencyUnit.USD,
        },
      }

      result = {
        ...result,
        ...newRecord,
      }

      return result
    }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateInput>)

    const batchOperations: Prisma.PrismaPromise<any>[] = []

    for (const commonService of Object.values(commonServiceObj)) {
      // ? 14. Insert or update cost daily by common service
      const upsertQuery = this.prisma.costDailyByCommonService.upsert({
        where: {
          UQ_CostDailyCommonService_CommonServiceId_Datetime: {
            commonServiceId: commonService.commonServiceId,
            date: commonService.date,
          },
        },
        create: commonService,
        update: {
          actualCostInUsd: commonService.actualCostInUsd,
          onDemandCostInUsd: commonService.onDemandCostInUsd,
          potentialSaving: commonService.potentialSaving,
          computeCost: commonService.computeCost,
          storageCost: commonService.storageCost,
          networkCost: commonService.networkCost,
          paasCost: commonService.paasCost,
          restCost: commonService.restCost,
        },
      })

      batchOperations.push(upsertQuery)
    }
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  /** SYNC COMMON SERVICE DAILY COST */
  /**
   * Asynchronous to calculate common service daily cost
   * also calculate product anomaly cost
   * also sync cost for last 4 days
   * @param orgId : Ogranization ID
   * @param isSyncHistory : Sync historical cost (in 6 months)
   * @param commonServiceIds : Common Service Ids
   * @param dateRange : From and to date
   */
  async syncCommonServiceDailyCost(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
    dateRange?: DateRange,
  ) {
    // aws console highest priority
    await this.createManyCommonServiceOnlyAWSConsole(
      orgId,
      isSyncHistory,
      commonServiceIds,
      dateRange,
    ).catch((err) =>
      this.logger.warn(
        `Error _createManyCommonServiceOnlyAWSConsole:>> ${err}`,
        err?.stack,
      ),
    )

    // ali console
    await this.createManyCsOnlyAli(
      orgId,
      isSyncHistory,
      commonServiceIds,
      dateRange,
    ).catch((err) =>
      this.logger.warn(`Error _createManyCsOnlyAli:>> ${err}`, err?.stack),
    )

    await this.syncServicesCommonServiceDailyCost(
      orgId,
      isSyncHistory,
      [],
      dateRange,
    ).catch((err) =>
      this.logger.error(
        `Error services common service cost:>> ${err}`,
        err?.stack,
      ),
    )

    const snapshotPromises = []
    // Sync snapshot common service daily
    snapshotPromises.push(
      this.snapshotCommonServiceMappingDaily(
        orgId,
        isSyncHistory,
        commonServiceIds,
      ),
    )
    // Sync snapshot common service daily by namespace
    snapshotPromises.push(
      this.snapshotCommonServiceNamespaceMappingDaily(
        orgId,
        isSyncHistory,
        commonServiceIds,
      ),
    )
    // Sync snapshot common service daily by pod
    snapshotPromises.push(
      this.snapshotCommonServicePodMappingDaily(
        orgId,
        isSyncHistory,
        commonServiceIds,
      ),
    )
    // Sync all snapshot
    await Promise.all(snapshotPromises).catch((err) =>
      this.logger.warn(`Error common service snapshot:>> ${err}`, err?.stack),
    )
    await this.createManyCommonServiceDailyCost(
      orgId,
      isSyncHistory,
      commonServiceIds,
      dateRange,
    ).catch((err) =>
      this.logger.warn(`Error common service cost:>> ${err}`, err?.stack),
    )

    await this.syncAwsUnallocatedMapping(orgId).catch((err) =>
      this.logger.error(
        `Error syncAwsUnallocatedMapping:>> ${err}`,
        err?.stack,
      ),
    )

    await this.createManyUnAllocatedCost(orgId, isSyncHistory, dateRange).catch(
      (err) =>
        this.logger.error(`Error unallocated cost:>> ${err}`, err?.stack),
    )

    await this.calculateCommonServiceAnomaly(orgId).catch((err) =>
      this.logger.warn(`Error common service anomaly:>> ${err}`, err?.stack),
    )
  }

  private async syncAwsUnallocatedMapping(orgId: number) {
    const unAllocatedCSIdQuery = Prisma.sql`
    SELECT id, name
    FROM platform_iam."CommonService" cs
    WHERE cs."organizationId" = ${orgId}
    AND cs."isDeleted" = FALSE
    AND cs."type"::TEXT = ${ProductTypeEnum.UNALLOCATED}
    `

    const AwsUnAllocatedCSIdResult = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ id: number; name: string }[]>(unAllocatedCSIdQuery)

    if (!AwsUnAllocatedCSIdResult?.length) {
      return
    }
    // delete aws unallocated cs mapping
    const deleteQuery = this.prisma.commonServiceMapping.deleteMany({
      where: {
        orgId,
        commonServiceId: {
          in: AwsUnAllocatedCSIdResult[0].id,
        },
      },
    })

    // create aws unallocated cs mapping
    const resourceDataIds =
      await CommonServiceUtils.getAwsUnallocatedResourceIds(
        orgId,
        this.prisma,
        this.logger,
      )

    const data = resourceDataIds.map((id) => {
      return {
        commonServiceName: AwsUnAllocatedCSIdResult[0].name,
        commonServiceId: AwsUnAllocatedCSIdResult[0].id,
        orgId,
        resourceDataId: id,
      }
    })

    const createQuery = this.prisma.commonServiceMapping.createMany({
      data: data,
      skipDuplicates: true,
    })
    const batchOperations = [deleteQuery, createQuery]
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  private async snapshotCommonServiceMappingDaily(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
  ) {
    await this.sharedModuleService.snapshotPerspectiveMappingDaily(
      orgId,
      COMMON_SERVICE_MAPPING_MODEL,
      isSyncHistory,
      commonServiceIds,
    )
  }

  private async snapshotCommonServiceNamespaceMappingDaily(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
  ) {
    await this.sharedModuleService.snapshotPerspectiveMappingDaily(
      orgId,
      COMMON_SERVICE_NAMESPACE_MAPPING_MODEL,
      isSyncHistory,
      commonServiceIds,
    )
  }

  private async snapshotCommonServicePodMappingDaily(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
  ) {
    await this.sharedModuleService.snapshotPerspectiveMappingDaily(
      orgId,
      COMMON_SERVICE_POD_MAPPING_MODEL,
      isSyncHistory,
      commonServiceIds,
    )
  }

  async getAllCsIds(orgId: number): Promise<number[]> {
    const query = Prisma.sql`
      SELECT id
      FROM platform_iam."CommonService" cs
      WHERE "organizationId" = ${orgId}
      AND "isDeleted" = FALSE
      AND "type" != 'UNALLOCATED'
    `

    const result = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ id: number }[]>(query)

    return result.map((item) => item.id)
  }

  async createManyCommonServiceOnlyAWSConsole(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
    dateRange?: DateRange,
  ): Promise<void> {
    // get the first day of current month because TAX of AWS change every day in the current month
    let fromDate = moment.utc().startOf('month').toDate()
    if (moment.utc().date() === 1) {
      fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
    }
    let commonIdsAws: number[] = []
    const listRule = await this.getListRuleCommonServices(
      orgId,
      commonServiceIds,
    )

    const commonIds = Object.keys(listRule).map((item) => Number.parseInt(item))
    for (let i = 0; i < commonIds.length; i++) {
      const commonServiceId = commonIds[i]
      const rules = listRule[commonServiceId]
      const isOnlyAws = await ProductUtils.isAwsAndTagRule(rules)
      if (isOnlyAws) {
        commonIdsAws.push(commonServiceId)
      }
    }
    commonIdsAws = _.uniq(commonIdsAws)
    if (!commonIdsAws?.length) {
      return
    }
    const isSyncFirstTime =
      !(await this.prisma.costDailyByCommonService.findFirst({
        where: {
          orgId,
          commonServiceId: {
            in: commonIdsAws,
          },
        },
      }))

    if (isSyncHistory || isSyncFirstTime) {
      fromDate = moment
        .utc()
        .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
        .startOf('month')
        .toDate()
    }

    const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
    const endDate =
      dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday
    const startDate = dateRange?.from || fromDate
    const costCSFetchFromAWS =
      (await ProductUtils.calculateCostFromAWSConsoleFromProducts(
        orgId,
        commonIdsAws,
        {
          from: startDate,
          to: endDate,
        },
        this.prisma,
        this.redisCacheService,
        this.logger,
        this.cloudAuthAwsService,
        true,
      )) as CommonServiceCostDailyEntity[]

    const resourceCosts = costCSFetchFromAWS
    const costDailyByCommonServiceDrilldowns: Prisma.CostDailyByCommonServiceDrilldownCreateManyInput[] =
      []
    const resourceObj: Record<
      string,
      Prisma.CostDailyByCommonServiceCreateInput
    > = resourceCosts.reduce((result, resourceCost) => {
      const key = `${resourceCost.commonServiceId}${moment
        .utc(resourceCost.date)
        .format(DATE_FORMAT.DATE)}`

      costDailyByCommonServiceDrilldowns.push({
        commonServiceId: resourceCost.commonServiceId,
        actualCostInUsd: resourceCost.cost,
        provider: resourceCost.provider,
        drilldownId: resourceCost.resourceDrilldownId,
        orgId,
        date: resourceCost.date,
      })

      let computeCost = result[key]?.computeCost || 0
      let storageCost = result[key]?.storageCost || 0
      let networkCost = result[key]?.networkCost || 0
      let paasCost = result[key]?.paasCost || 0
      let restCost = result[key]?.restCost || 0

      const currentResourceTrueCost = resourceCost?.cost || 0
      const existedResourceTrueCost = result[key]?.actualCostInUsd || 0
      const containerTrueCost = 0

      const actualCostInUsd =
        currentResourceTrueCost + existedResourceTrueCost + containerTrueCost

      const currentResourceOnDemandCost =
        resourceCost?.onDemandCost || currentResourceTrueCost

      const existedResourceOnDemandCost = result[key]?.onDemandCostInUsd || 0
      const containerOnDemandCost = 0

      const onDemandCostInUsd =
        currentResourceOnDemandCost +
          existedResourceOnDemandCost +
          containerOnDemandCost || actualCostInUsd

      switch (resourceCost.resourceDrilldownType) {
        case ResourceDrilldownTypeEnum.COMPUTE:
          computeCost += currentResourceTrueCost
          break

        case ResourceDrilldownTypeEnum.STORAGE:
          storageCost += currentResourceTrueCost
          break

        case ResourceDrilldownTypeEnum.NETWORK:
          networkCost += currentResourceTrueCost
          break

        case ResourceDrilldownTypeEnum.PAAS:
          paasCost += currentResourceTrueCost
          break

        default:
          restCost += currentResourceTrueCost
      }

      const newRecord: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateInput
      > = {
        [key]: {
          orgId,
          commonServiceId: resourceCost.commonServiceId,
          actualCostInUsd,
          onDemandCostInUsd,
          potentialSaving: 0,
          computeCost,
          storageCost,
          networkCost,
          paasCost,
          restCost,
          date: moment.utc(resourceCost.date).toDate(),
          currencyUnit: CurrencyUnit.USD,
        },
      }

      result = {
        ...result,
        ...newRecord,
      }

      return result
    }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateInput>)

    const commonServiceObj = { ...resourceObj }
    let batchOperations: Prisma.PrismaPromise<any>[] = []
    batchOperations.push(
      this.prisma.costDailyByCommonServiceDrilldown.deleteMany({
        where: {
          commonServiceId: { in: commonIdsAws },
          orgId,
          date: { gte: startDate, lte: endDate },
        },
      }),
      this.prisma.costDailyByCommonServiceDrilldown.createMany({
        data: costDailyByCommonServiceDrilldowns,
      }),
    )

    for (const commonService of Object.values(commonServiceObj)) {
      // ? 14. Insert or update cost daily by common service
      const upsertQuery = this.prisma.costDailyByCommonService.upsert({
        where: {
          UQ_CostDailyCommonService_CommonServiceId_Datetime: {
            commonServiceId: commonService.commonServiceId,
            date: commonService.date,
          },
        },
        create: commonService,
        update: {
          actualCostInUsd: commonService.actualCostInUsd,
          onDemandCostInUsd: commonService.onDemandCostInUsd,
          potentialSaving: commonService.potentialSaving,
          computeCost: commonService.computeCost,
          storageCost: commonService.storageCost,
          networkCost: commonService.networkCost,
          paasCost: commonService.paasCost,
          restCost: commonService.restCost,
        },
      })

      batchOperations.push(upsertQuery)
      if (batchOperations.length > 500) {
        await this.prisma.$transaction(batchOperations)
        batchOperations = []
      }
    }

    await this.prisma.$transaction(batchOperations)
  }

  // This is support only for Indosat which product created by Rule = Ali and Account
  // this will calculate the cost based on cost_service table
  // which is cost fetched from Ali console and group by services
  async createManyCsOnlyAli(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
    dateRange?: DateRange,
  ): Promise<void> {
    // get the first day of current month because TAX of AWS change every day in the current month
    let fromDate = moment.utc().startOf('month').toDate()
    if (moment.utc().date() === 1) {
      fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
    }
    let csIdsAli: number[] = []
    const listRule = await this.getListRuleCommonServices(
      orgId,
      commonServiceIds,
    )
    const commonIds = Object.keys(listRule).map((item) => Number.parseInt(item))
    for (let i = 0; i < commonIds.length; i++) {
      const commonId = commonIds[i]
      const rules = listRule[commonId]

      const isOnlyAli = await ProductUtils.onlyCallAli(
        orgId,
        this.prisma,
        rules,
      )
      if (isOnlyAli) {
        csIdsAli.push(commonId)
      }
    }
    csIdsAli = _.uniq(csIdsAli)

    if (!csIdsAli?.length) {
      return
    }

    const isSyncFirstTime =
      !(await this.prisma.costDailyByCommonService.findFirst({
        where: {
          orgId,
          commonServiceId: {
            in: csIdsAli,
          },
        },
      }))

    if (isSyncHistory || isSyncFirstTime) {
      fromDate = moment
        .utc()
        .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
        .startOf('month')
        .toDate()
    }

    const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
    const startDate = dateRange?.from || fromDate
    const endDate =
      dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

    for (const csId of csIdsAli) {
      const integrations: number[] = []
      const csRules = listRule[csId]

      csRules.forEach((rule) => {
        if (rule.type === ScopeTypeEnum.ACCOUNT) {
          integrations.push(...(rule.values as number[]))
        }
      })

      const where: Prisma.CostServiceWhereInput = {
        AND: [
          {
            integration: {
              isDeleted: false,
              provider: CloudProvider.ALC,
              orgId,
            },
          },
          {
            integrationId:
              integrations.length > 0
                ? {
                    in: integrations,
                  }
                : undefined,
          },
          {
            date: {
              gte: startDate,
              lte: endDate,
            },
          },
        ],
      }

      const csCost = await this.prisma.costService.groupBy({
        by: ['date'],
        where,
        _sum: {
          amountInUsd: true,
          onDemandCostInUsd: true,
          discount: true,
        },
      })

      const csObj = csCost.map((item) => {
        return {
          orgId,
          commonServiceId: csId,
          actualCost: item._sum.amountInUsd - item._sum.discount,
          actualCostInUsd: item._sum.amountInUsd - item._sum.discount,
          onDemandCostInUsd: item._sum.amountInUsd,
          date: item.date,
          potentialSaving: 0,
          computeCost: 0,
          storageCost: 0,
          networkCost: 0,
          paasCost: 0,
          restCost: 0,
          currencyUnit: CurrencyUnit.USD,
        }
      })
      this.logger.log({
        describe: '_aliProductObj',
        csId,
        integrations,
        productRules: csRules,
        productCostLength: csCost.length,
      })
      for (const costProductByDate of csObj) {
        await this.prisma.costDailyByCommonService.upsert({
          where: {
            UQ_CostDailyCommonService_CommonServiceId_Datetime: {
              commonServiceId: costProductByDate.commonServiceId,
              date: costProductByDate.date,
            },
          },
          create: costProductByDate,
          update: {
            actualCostInUsd: costProductByDate.actualCostInUsd,
            onDemandCostInUsd: costProductByDate.onDemandCostInUsd,
            potentialSaving: costProductByDate.potentialSaving,
            computeCost: costProductByDate.computeCost,
            storageCost: costProductByDate.storageCost,
            networkCost: costProductByDate.networkCost,
            paasCost: costProductByDate.paasCost,
            restCost: costProductByDate.restCost,
          },
        })
      }
    }
  }

  async getListRuleCommonServices(
    orgId: number,
    ids?: number[],
  ): Promise<{ [key: string]: ScopeFilterType[] }> {
    const commonServiceIdsQuery = ids?.length
      ? Prisma.sql`AND cs.id IN (${Prisma.join(ids)})`
      : Prisma.empty
    const query = Prisma.sql`
      SELECT
        pfr."type" AS "type",
        pfr."operator",
        pfr."values" AS "values",
        cs.id
      FROM
        platform_iam."CommonService" cs
      LEFT JOIN platform_iam."ProductFilterScope" pfs
      ON
        pfs."commonServiceId"  = cs.id
      LEFT JOIN platform_iam."ProductFilterRule" pfr
      ON
        pfs.id = pfr."productFilterScopeId"
      WHERE
        cs."organizationId" = ${orgId}
        AND cs."isDeleted" = FALSE
        AND cs."type" != 'UNALLOCATED'
        ${commonServiceIdsQuery}
    `
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRaw<ScopeFilterType[]>(query)
    const mapping = {}
    result.forEach((rule) => {
      if (!mapping[rule.id]) {
        mapping[rule.id] = []
      }
      mapping[rule.id].push(rule)
    })
    return mapping
  }

  async createManyCommonServiceDailyCost(
    orgId: number,
    isSyncHistory = false,
    commonServiceIds?: number[],
    dateRange?: DateRange,
  ): Promise<void> {
    // get the first day of current month because TAX of AWS change every day in the current month
    let fromDate = moment.utc().startOf('month').toDate()

    if (moment.utc().date() === 1) {
      fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
    }

    let csIdsCalByAssets: number[] = []
    let csIdsCalByAWSConsole: number[] = []
    const commonIdsAws: number[] = []

    const csByServiceObjList = await this.listAllServicesCommonService(
      orgId,
      commonServiceIds,
    )

    const csByService: number[] = csByServiceObjList.map((item) => item.id)

    const awsUnallocatedQuery = Prisma.sql`
      SELECT cs.id
      FROM platform_iam."CommonService" cs
      WHERE cs."isDeleted" = FALSE
      AND cs."organizationId" = ${orgId}
      AND cs."type"::TEXT = ${ProductTypeEnum.UNALLOCATED}
    `

    const awsUnallocatedIds = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ id: number }[]>(awsUnallocatedQuery)

    const commonIdsAli: number[] = []

    const listRule = await this.getListRuleCommonServices(
      orgId,
      commonServiceIds,
    )

    let commonIds = Object.keys(listRule).map((item) => Number.parseInt(item))

    // get common service which only call aws console
    for (let i = 0; i < commonIds.length; i++) {
      const commonServiceId = commonIds[i]
      const rules = listRule[commonServiceId]
      const isOnlyAws = await ProductUtils.isAwsAndTagRule(rules)
      const isOnlyAli = await ProductUtils.onlyCallAli(
        orgId,
        this.prisma,
        rules,
      )
      if (isOnlyAws) {
        commonIdsAws.push(commonServiceId)
      } else if (isOnlyAli) {
        commonIdsAli.push(commonServiceId)
      }
    }

    // exclude common service which only call aws console
    commonIds = commonIds.filter((item) => !commonIdsAws.includes(item))
    // exclude common service by services type
    commonIds = commonIds.filter((item) => !csByService.includes(item))

    // exclude Perspectives which only call ali
    commonIds = commonIds.filter((item) => !commonIdsAli.includes(item))

    // exclude unallocated
    commonIds = commonIds.filter(
      (item) =>
        !commonIdsAws.includes(item) &&
        !commonIdsAli.includes(item) &&
        !awsUnallocatedIds.map((i) => i.id).includes(item),
    )

    if (!commonIds?.length) {
      return
    }

    for (let i = 0; i < commonIds.length; i++) {
      const commonServiceId = commonIds[i]
      const rules = listRule[commonServiceId]
      const isAssetLevel = await ProductUtils.isCalculatedByAssetsLevel(
        rules,
        orgId,
        this.prisma,
      )
      if (isAssetLevel) {
        csIdsCalByAssets.push(commonServiceId)
      } else {
        csIdsCalByAWSConsole.push(commonServiceId)
      }
    }
    csIdsCalByAssets = _.uniq(csIdsCalByAssets)
    csIdsCalByAWSConsole = _.uniq(csIdsCalByAWSConsole)

    // ? 1. Sync history on first time
    const isSyncFirstTime =
      !(await this.prisma.costDailyByCommonService.findFirst({
        where: {
          orgId,
          commonServiceId: {
            in: commonServiceIds?.length ? commonServiceIds : undefined,
          },
        },
      }))

    if (isSyncHistory || isSyncFirstTime) {
      fromDate = moment
        .utc()
        .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
        .startOf('month')
        .toDate()
    }

    const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()

    let endDate =
      dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

    const startDate = dateRange?.from || fromDate

    const costCSFetchFromAWS =
      (await ProductUtils.calculateCostFromAWSConsoleFromProducts(
        orgId,
        csIdsCalByAWSConsole,
        {
          from: startDate,
          to: endDate,
        },
        this.prisma,
        this.redisCacheService,
        this.logger,
        this.cloudAuthAwsService,
        true,
      )) as CommonServiceCostDailyEntity[]

    this.logger.log({
      describe: '_costCSFetchFromAWS',
      costCSFetchFromAWS: costCSFetchFromAWS.map(
        (item) => item.commonServiceId,
      ),
    })
    while (
      moment
        .utc(startDate)
        .startOf('day')
        .isBefore(moment.utc(endDate).startOf('day'))
    ) {
      const startDateTraveler = Time.getBackwardDate(
        endDate,
        startDate,
        this.COST_DAY_WINDOW_SIZE,
      )

      dateRange = {
        from: startDateTraveler,
        to: endDate,
      }

      // cost from aws truncated by date
      const costFromAWS = costCSFetchFromAWS.filter(
        (item) => item.date >= dateRange.from && item.date <= dateRange.to,
      )

      // Common queries
      const commonServiceIdQuery = commonServiceIds?.length
        ? Prisma.sql`
            AND scs."commonServiceId" IN (${Prisma.join(commonServiceIds)})
          `
        : Prisma.empty

      const fromDateQuery = Prisma.sql`
        AND scs."date" >= ${dateRange?.from || fromDate}
      `

      const toDateQuery = dateRange?.to
        ? Prisma.sql`AND scs."date" <= ${dateRange?.to} `
        : Prisma.empty

      const resourceIncludeAWSQuery =
        csIdsCalByAssets.length > 0
          ? Prisma.sql`
          SELECT
            "commonServiceId",
            scs."orgId",
            "date",
            "cloudId",
            rdd.id AS "resourceDrilldownId",
            COALESCE(rdd.type, 'REST') AS "resourceDrilldownType",
            i.provider
          FROM cloud_provider_driver.snapshot_common_service scs
          JOIN cloud_provider_driver.resource_data rd ON scs."resourceDataId" = rd.id
          JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
          JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
          LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
          LEFT JOIN cloud_provider_driver.resource_drilldown_mapping rdm ON rt.id = rdm."resourceTypeId"
          LEFT JOIN cloud_provider_driver.resource_drilldown rdd ON rdd.id = rdm."resourceDrilldownId"
          WHERE scs."orgId" = ${orgId}
            AND scs."commonServiceId" IN (${Prisma.join(csIdsCalByAssets)})
            ${fromDateQuery}
            ${toDateQuery}
          GROUP BY
            "commonServiceId",
            "cloudId",
            rdd.id,
            i.provider,
            scs."orgId",
            "date"
        `
          : Prisma.empty

      const resourceExcludeAWSQuery =
        csIdsCalByAWSConsole.length > 0
          ? Prisma.sql`
          SELECT
            "commonServiceId",
            scs."orgId",
            "date",
            "cloudId",
            rdd.id AS "resourceDrilldownId",
            COALESCE(rdd.type, 'REST') AS "resourceDrilldownType",
            i.provider
          FROM cloud_provider_driver.snapshot_common_service scs
          JOIN cloud_provider_driver.resource_data rd ON scs."resourceDataId" = rd.id
          JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
          JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
          LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
          LEFT JOIN cloud_provider_driver.resource_drilldown_mapping rdm ON rt.id = rdm."resourceTypeId"
          LEFT JOIN cloud_provider_driver.resource_drilldown rdd ON rdd.id = rdm."resourceDrilldownId"
          WHERE scs."orgId" = ${orgId}
            AND scs."commonServiceId" IN (${Prisma.join(csIdsCalByAWSConsole)})
            ${fromDateQuery}
            ${toDateQuery}
            AND i.provider != 'AWS'
          GROUP BY
            "commonServiceId",
            "cloudId",
            rdd.id,
            i.provider,
            scs."orgId",
            "date"
        `
          : Prisma.empty

      const allResourceDataQuery = Prisma.sql`
        SELECT
          "commonServiceId",
          scs."orgId",
          "date",
          "cloudId",
          rdd.id AS "resourceDrilldownId",
          COALESCE(rdd.type, 'REST') AS "resourceDrilldownType",
          i.provider
        FROM cloud_provider_driver.snapshot_common_service scs
        JOIN cloud_provider_driver.resource_data rd ON scs."resourceDataId" = rd.id
        JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
        LEFT JOIN cloud_provider_driver.resource_drilldown_mapping rdm ON rt.id = rdm."resourceTypeId"
        LEFT JOIN cloud_provider_driver.resource_drilldown rdd ON rdd.id = rdm."resourceDrilldownId"
        WHERE scs."orgId" = ${orgId}
          ${commonServiceIdQuery}
          ${fromDateQuery}
          ${toDateQuery}
        GROUP BY
          "commonServiceId",
          "cloudId",
          rdd.id,
          i.provider,
          scs."orgId",
          "date"
      `

      // ? 3. Make query get common service namespace
      const namespaceQuery = Prisma.sql`
        SELECT
          "commonServiceId",
          "namespaceId",
          "orgId",
          "name",
          "date"
        FROM cloud_provider_driver.snapshot_common_service_namespace scs
        JOIN
          cloud_provider_driver.container_namespace ns
          ON scs."namespaceId" = ns.id
        WHERE
          scs."orgId" = ${orgId}
          ${commonServiceIdQuery}
          ${fromDateQuery}
          ${toDateQuery}
        GROUP BY
          "commonServiceId",
          "namespaceId",
          "orgId",
          "name",
          "date"
      `

      // ? 4. Make query get common service pod
      const podQuery = Prisma.sql`
        SELECT
          "commonServiceId" AS "commonServiceId",
          "podId" AS "podId",
          "orgId",
          "name",
          "date"
        FROM cloud_provider_driver.snapshot_common_service_pod scs
        JOIN
          container_pod po
          ON scs."podId" = po.id
        WHERE scs."orgId" = ${orgId}
          AND scs."isDeleted" = FALSE
          ${commonServiceIdQuery}
          ${fromDateQuery}
          ${toDateQuery}
        GROUP BY
          "commonServiceId",
          "podId",
          "orgId",
          "name",
          "date"
      `

      // ? 6. Make query get cost to common service resource data
      const resourceCostIncludeAWSQuery =
        csIdsCalByAssets.length > 0
          ? Prisma.sql`
            WITH common_service_resource AS (
              ${resourceIncludeAWSQuery}
            )
            SELECT
              "commonServiceId",
              csr."resourceDrilldownId",
              csr."resourceDrilldownType",
              csr.provider,
              "startDate" AS "date",
              "resourceDrilldownType",
              SUM(cd."amountInUsd") AS "cost",
              SUM(
                CASE
                  WHEN cd."isSavingsApplied" IS TRUE THEN cd."onDemandCost"
                  ELSE cd."amountInUsd"
                END
              ) AS "onDemandCost"
            FROM common_service_resource csr
            JOIN cloud_provider_driver.cost_daily cd ON LOWER(csr."cloudId") = LOWER(cd."cloudId")
              AND "startDate" = "date"
            JOIN cloud_provider_driver.job_info ji ON cd."jobInfoId" = ji.id
            JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
              AND i."orgId" = csr."orgId"
            WHERE
              ji."isDeleted" = FALSE
              AND "startDate" >= ${dateRange.from}
              AND "startDate" <= ${dateRange.to}
            GROUP BY
              "commonServiceId",
              csr."resourceDrilldownId",
              csr."resourceDrilldownType",
              "startDate",
              csr.provider
          `
          : Prisma.empty

      const resourceCostExcludeAWSQuery =
        csIdsCalByAWSConsole.length > 0
          ? Prisma.sql`
            WITH common_service_resource AS (
              ${resourceExcludeAWSQuery}
            )
            SELECT
              "commonServiceId",
              csr."resourceDrilldownId",
              csr."resourceDrilldownType",
              csr.provider,
              "startDate" AS "date",
              "resourceDrilldownType",
              SUM(cd."amountInUsd") AS "cost",
              SUM(
                CASE
                  WHEN cd."isSavingsApplied" IS TRUE THEN cd."onDemandCost"
                  ELSE cd."amountInUsd"
                END
              ) AS "onDemandCost"
            FROM common_service_resource csr
            JOIN cloud_provider_driver.cost_daily cd ON LOWER(csr."cloudId") = LOWER(cd."cloudId")
              AND "startDate" = "date"
            JOIN cloud_provider_driver.job_info ji ON cd."jobInfoId" = ji.id
            JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
              AND i."orgId" = csr."orgId"
            WHERE
              ji."isDeleted" = FALSE
              AND "startDate" >= ${dateRange.from}
              AND "startDate" <= ${dateRange.to}
            GROUP BY
              "commonServiceId",
              csr."resourceDrilldownId",
              csr."resourceDrilldownType",
              "startDate",
              csr.provider
          `
          : Prisma.empty

      const getResourceCostIncludeAWSPromise = this.prisma
        .connectSlaveDB()
        .$queryRaw<CommonServiceCostDailyEntity[]>(resourceCostIncludeAWSQuery)

      const getResourceCostExcludeAWSPromise = this.prisma
        .connectSlaveDB()
        .$queryRaw<CommonServiceCostDailyEntity[]>(resourceCostExcludeAWSQuery)

      // ? 7. Make query get cost to common service namespace
      const getNamespaceCostQuery = Prisma.sql`
        WITH common_service_namespace AS (
          ${namespaceQuery}
        )
        SELECT
          "commonServiceId",
          cmns."namespaceId" AS "namespaceId",
          DATE_TRUNC('day', knc."startTime") AS "date",
          SUM(knc."totalCost") AS "cost"
        FROM common_service_namespace cmns
        JOIN
          k8s_external_endpoint."K8sCluster" kc
          ON cmns."orgId" = kc."orgId"
        JOIN
          k8s_external_endpoint."K8sNamespace" kn
          ON kc."id" = kn."clusterId"
          AND cmns."name" = kn."name"
        JOIN
          k8s_external_endpoint."K8sNamespaceCost" knc
          ON kn.id = knc."namespaceId"
          AND DATE_TRUNC('day', knc."startTime") = "date"
        WHERE
          "startTime" >= ${dateRange.from}
          AND "startTime" <= ${dateRange.to}
        GROUP BY
          "commonServiceId",
          cmns."namespaceId",
          DATE_TRUNC('day', knc."startTime")
      `

      const getNamespaceCostPromise = this.prisma
        .connectSlaveDB()
        .$queryRaw<CommonServiceNamespaceCostDailyEntity[]>(
          getNamespaceCostQuery,
        )

      // ? 8. Make query get cost to common service pod
      const getPodCostQuery = Prisma.sql`
        WITH common_service_pod AS (
          ${podQuery}
        )
        SELECT
          "commonServiceId",
          cmp."podId" AS "podId",
          DATE_TRUNC('day', kpc."startTime") AS "date",
          SUM(kpc."totalCost") AS "cost"
        FROM common_service_pod cmp
        JOIN
          k8s_external_endpoint."K8sCluster" kc
          ON cmp."orgId" = kc."orgId"
        JOIN
          k8s_external_endpoint."K8sPod" kp
          ON kc."id" = kp."clusterId"
          AND cmp."name" = kp."name"
        JOIN
          k8s_external_endpoint."K8sPodCost" kpc
          ON kp.id = kpc."podId"
          AND DATE_TRUNC('day', kpc."startTime") = "date"
        WHERE
          "startTime" >= ${dateRange.from}
          AND "startTime" <= ${dateRange.to}
        GROUP BY
          "commonServiceId",
          cmp."podId",
          DATE_TRUNC('day', kpc."startTime")
      `

      const getPodCostPromise = this.prisma
        .connectSlaveDB()
        .$queryRaw<CommonServicePodCostDailyEntity[]>(getPodCostQuery)

      // ? 9. Make query get potential saving to common service
      const getPotentialSavingQuery = Prisma.sql`
        WITH common_service_resource AS (
          ${allResourceDataQuery}
        )
        SELECT
          "commonServiceId" AS "commonServiceId",
          DATE_TRUNC('day', re."createdAt") AS "date",
          SUM(re."potentialSaving") as "potentialSaving"
        FROM common_service_resource csr
        JOIN
          cloud_provider_driver.recommendation re
          ON LOWER(re."recommendationCloudId") = LOWER(csr."cloudId")
          AND DATE_TRUNC('day', re."createdAt") = "date"
        JOIN
          cloud_provider_driver.job_info ji
          ON re."jobInfoId" = ji.id
        JOIN
          cloud_provider_driver.integration i
          ON ji."integrationId" = i.id
          AND i."orgId" = csr."orgId"
        WHERE
          i."isDeleted" = FALSE
          AND re."createdAt" >= ${dateRange.from}
          AND re."createdAt" <= ${dateRange.to}
          AND re.state NOT IN ('DISMISSED', 'DEPRECATED')
          AND re."isDeleted" = FALSE
        GROUP BY
          "commonServiceId",
          DATE_TRUNC('day', re."createdAt")
      `

      const getPotentialSavingPromise = this.prisma
        .connectSlaveDB()
        .$queryRaw<CommonServiceRecommendationEntity[]>(getPotentialSavingQuery)

      const [
        resourceCostInCludeAWS,
        resourceCostExcludeAWS,
        namespaceCosts,
        podCosts,
        potentialSavings,
      ] = await Promise.all([
        getResourceCostIncludeAWSPromise,
        getResourceCostExcludeAWSPromise,
        getNamespaceCostPromise,
        getPodCostPromise,
        getPotentialSavingPromise,
      ]).catch((e) => {
        this.logger.warn(`Error common service snapshot raw sql:>> ${e}`)
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

      if (
        !resourceCostInCludeAWS?.length &&
        !resourceCostExcludeAWS?.length &&
        !namespaceCosts?.length &&
        !podCosts?.length &&
        !potentialSavings?.length &&
        !costFromAWS?.length
      ) {
        endDate = startDateTraveler
        continue
      }
      const resourceCosts = [
        ...resourceCostInCludeAWS,
        ...resourceCostExcludeAWS,
        ...costFromAWS,
      ]

      this.logger.log({
        describe: '_resourceCosts',
        resourceCostInCludeAWS: resourceCostInCludeAWS.length,
        resourceCostExcludeAWS: resourceCostExcludeAWS.length,
        costProductFetchFromAWS: costFromAWS.length,
        resourceCosts: resourceCosts.length,
      })

      // ? 10. Make common service id and date mapping with the cost daily by common service namespace
      const namespaceObj: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateManyInput
      > = namespaceCosts.reduce((result, namespaceCost) => {
        const key = `${namespaceCost.commonServiceId}${moment
          .utc(namespaceCost.date)
          .format(DATE_FORMAT.DATE)}`

        const currentNsTrueCost = namespaceCost?.cost || 0
        const existedNsTrueCost = result[key]?.actualCostInUsd || 0
        const actualCostInUsd = currentNsTrueCost + existedNsTrueCost

        const currentNsOnDemandCost =
          namespaceCost?.onDemandCost || currentNsTrueCost

        const existedNsOnDemandCost = result[key]?.onDemandCostInUsd || 0

        const onDemandCostInUsd =
          currentNsOnDemandCost + existedNsOnDemandCost || actualCostInUsd

        const newRecord: Record<
          string,
          Prisma.CostDailyByCommonServiceCreateManyInput
        > = {
          [key]: {
            orgId,
            commonServiceId: namespaceCost.commonServiceId,
            actualCostInUsd,
            onDemandCostInUsd,
            potentialSaving: 0,
            computeCost: 0,
            storageCost: 0,
            networkCost: 0,
            paasCost: 0,
            restCost: actualCostInUsd,
            date: moment.utc(namespaceCost.date).toDate(),
            currencyUnit: CurrencyUnit.USD,
          },
        }

        result = {
          ...result,
          ...newRecord,
        }
        return result
      }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateManyInput>)

      // ? 11. Make common service id and date mapping with the cost daily by common service pod
      const podObj: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateManyInput
      > = podCosts.reduce((result, podCost) => {
        const key = `${podCost.commonServiceId}${moment
          .utc(podCost.date)
          .format(DATE_FORMAT.DATE)}`

        const currentPodTrueCost = podCost?.cost || 0
        const existedPodTrueCost = result[key]?.actualCostInUsd || 0
        const nsTrueCost = namespaceObj[key]?.actualCostInUsd || 0

        const actualCostInUsd =
          currentPodTrueCost + existedPodTrueCost + nsTrueCost

        const currentPodOnDemandCost =
          podCost?.onDemandCost || currentPodTrueCost
        const existedPodOnDemandCost = result[key]?.onDemandCostInUsd || 0
        const nsOnDemandCost = namespaceObj[key]?.onDemandCostInUsd || 0

        const onDemandCostInUsd =
          currentPodOnDemandCost + existedPodOnDemandCost + nsOnDemandCost ||
          actualCostInUsd

        const newRecord: Record<
          string,
          Prisma.CostDailyByCommonServiceCreateManyInput
        > = {
          [key]: {
            orgId,
            commonServiceId: podCost.commonServiceId,
            actualCostInUsd,
            onDemandCostInUsd,
            potentialSaving: 0,
            computeCost: 0,
            storageCost: 0,
            networkCost: 0,
            paasCost: 0,
            restCost: actualCostInUsd,
            date: moment.utc(podCost.date).toDate(),
            currencyUnit: CurrencyUnit.USD,
          },
        }

        result = {
          ...result,
          ...newRecord,
        }

        return result
      }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateManyInput>)

      const containerObj = { ...namespaceObj, ...podObj }

      const costDailyByCommonServiceDrilldowns: Prisma.CostDailyByCommonServiceDrilldownCreateManyInput[] =
        []

      // ? 12. Make common service id and date mapping with the cost daily by common service
      const resourceObj: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateInput
      > = resourceCosts.reduce((result, resourceCost) => {
        const key = `${resourceCost.commonServiceId}${moment
          .utc(resourceCost.date)
          .format(DATE_FORMAT.DATE)}`

        costDailyByCommonServiceDrilldowns.push({
          commonServiceId: resourceCost.commonServiceId,
          actualCostInUsd: resourceCost.cost,
          provider: resourceCost.provider,
          drilldownId: resourceCost.resourceDrilldownId,
          orgId,
          date: resourceCost.date,
        })

        let computeCost = result[key]?.computeCost || 0
        let storageCost = result[key]?.storageCost || 0
        let networkCost = result[key]?.networkCost || 0
        let paasCost = result[key]?.paasCost || 0
        let restCost = result[key]?.restCost || 0

        const currentResourceTrueCost = resourceCost?.cost || 0
        const existedResourceTrueCost = result[key]?.actualCostInUsd || 0
        const containerTrueCost = containerObj[key]?.actualCostInUsd || 0

        const actualCostInUsd =
          currentResourceTrueCost + existedResourceTrueCost + containerTrueCost

        const currentResourceOnDemandCost =
          resourceCost?.onDemandCost || currentResourceTrueCost

        const existedResourceOnDemandCost = result[key]?.onDemandCostInUsd || 0
        const containerOnDemandCost = containerObj[key]?.onDemandCostInUsd || 0

        const onDemandCostInUsd =
          currentResourceOnDemandCost +
            existedResourceOnDemandCost +
            containerOnDemandCost || actualCostInUsd

        switch (resourceCost.resourceDrilldownType) {
          case ResourceDrilldownTypeEnum.COMPUTE:
            computeCost += currentResourceTrueCost
            break

          case ResourceDrilldownTypeEnum.STORAGE:
            storageCost += currentResourceTrueCost
            break

          case ResourceDrilldownTypeEnum.NETWORK:
            networkCost += currentResourceTrueCost
            break

          case ResourceDrilldownTypeEnum.PAAS:
            paasCost += currentResourceTrueCost
            break

          default:
            restCost += currentResourceTrueCost
        }

        const newRecord: Record<
          string,
          Prisma.CostDailyByCommonServiceCreateInput
        > = {
          [key]: {
            orgId,
            commonServiceId: resourceCost.commonServiceId,
            actualCostInUsd,
            onDemandCostInUsd,
            potentialSaving: 0,
            computeCost,
            storageCost,
            networkCost,
            paasCost,
            restCost,
            date: moment.utc(resourceCost.date).toDate(),
            currencyUnit: CurrencyUnit.USD,
          },
        }

        result = {
          ...result,
          ...newRecord,
        }

        return result
      }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateInput>)

      let commonServiceObj = { ...containerObj, ...resourceObj }

      // ? 13. Make cloudId and date mapping with USD amount
      const potentialSavingsObj: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateInput
      > = potentialSavings.reduce((result, potentialSaving) => {
        const key = `${potentialSaving.commonServiceId}${moment
          .utc(potentialSaving.date)
          .format(DATE_FORMAT.DATE)}`

        const currentCommonService = commonServiceObj[key]

        const computeCost = currentCommonService?.computeCost || 0
        const storageCost = currentCommonService?.storageCost || 0
        const networkCost = currentCommonService?.networkCost || 0
        const paasCost = currentCommonService?.paasCost || 0
        const restCost = currentCommonService?.restCost || 0
        const actualCostInUsd = currentCommonService?.actualCostInUsd || 0

        const onDemandCostInUsd =
          currentCommonService?.onDemandCostInUsd || actualCostInUsd

        const currentSavings =
          (result[key]?.potentialSaving || 0) +
          (potentialSaving?.potentialSaving || 0)

        const newRecord: Record<
          string,
          Prisma.CostDailyByCommonServiceCreateInput
        > = {
          [key]: {
            orgId,
            commonServiceId: potentialSaving.commonServiceId,
            actualCostInUsd,
            onDemandCostInUsd,
            potentialSaving: currentSavings,
            computeCost,
            storageCost,
            networkCost,
            paasCost,
            restCost,
            date: moment.utc(potentialSaving.date).toDate(),
            currencyUnit: CurrencyUnit.USD,
          },
        }

        result = {
          ...result,
          ...newRecord,
        }

        return result
      }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateInput>)

      commonServiceObj = { ...commonServiceObj, ...potentialSavingsObj }
      const batchOperations: Prisma.PrismaPromise<any>[] = []

      batchOperations.push(
        this.prisma.costDailyByCommonServiceDrilldown.deleteMany({
          where: {
            commonServiceId: { in: commonServiceIds },
            orgId,
            date: { gte: dateRange.from, lte: dateRange.to },
          },
        }),
        this.prisma.costDailyByCommonServiceDrilldown.createMany({
          data: costDailyByCommonServiceDrilldowns,
        }),
      )

      for (const commonService of Object.values(commonServiceObj)) {
        // ? 14. Insert or update cost daily by common service
        const upsertQuery = this.prisma.costDailyByCommonService.upsert({
          where: {
            UQ_CostDailyCommonService_CommonServiceId_Datetime: {
              commonServiceId: commonService.commonServiceId,
              date: commonService.date,
            },
          },
          create: commonService,
          update: {
            actualCostInUsd: commonService.actualCostInUsd,
            onDemandCostInUsd: commonService.onDemandCostInUsd,
            potentialSaving: commonService.potentialSaving,
            computeCost: commonService.computeCost,
            storageCost: commonService.storageCost,
            networkCost: commonService.networkCost,
            paasCost: commonService.paasCost,
            restCost: commonService.restCost,
          },
        })

        batchOperations.push(upsertQuery)
      }

      await this.prisma.$transaction(batchOperations)
      endDate = startDateTraveler
    }
  }

  /**
   * Asynchronous to calculate common service anomaly cost
   * @param orgId : Ogranization ID
   */
  private async calculateCommonServiceAnomaly(orgId: number) {
    const yesterday = moment.utc().subtract(1, 'day').startOf('day').toDate()
    const fromDate = moment
      .utc(yesterday)
      .subtract(this.COST_ANOMALIES_MAX_WINDOW_SIZE, 'day')
      .toDate()

    const yesterdayCostPromise = this.prisma.costDailyByCommonService.findMany({
      where: {
        orgId,
        date: yesterday,
      },
    })

    const sampleCountPromise = this.prisma.costDailyByCommonService.groupBy({
      by: ['commonServiceId'],
      _count: true,
      where: {
        orgId,
        date: {
          gte: fromDate,
          lte: yesterday,
        },
      },
    })

    const [yesterdayCost, sampleCount] = await Promise.all([
      yesterdayCostPromise,
      sampleCountPromise,
    ])

    const commonServiceMapYesterdayCost = yesterdayCost.reduce(
      (result, current) => ({
        ...result,
        [current.commonServiceId]: current?.actualCostInUsd || 0,
      }),
      {},
    )

    const commonServiceMapSampleSize = sampleCount.reduce((result, current) => {
      const key = current.commonServiceId
      const cost = commonServiceMapYesterdayCost[key]
      let sampleSize = this.COST_ANOMALIES_MAX_WINDOW_SIZE
      if (current._count < this.COST_ANOMALIES_MIN_WINDOW_SIZE || !cost) {
        return result
      }

      if (current._count < this.COST_ANOMALIES_MAX_WINDOW_SIZE) {
        sampleSize = this.COST_ANOMALIES_MIN_WINDOW_SIZE
      }
      return {
        ...result,
        [key]: sampleSize,
      }
    }, {})

    const agvAndStddevQuery = Prisma.sql`
      SELECT
        "commonServiceId" AS "commonServiceId",
        AVG("actualCostInUsd") AS "avgInUsd",
        stddev("actualCostInUsd") AS "stddevInUsd"
      FROM
      cloud_provider_driver.cost_daily_by_common_service
      WHERE "orgId" = ${orgId}
        AND date BETWEEN ${fromDate} AND ${yesterday}
      GROUP BY "commonServiceId";
    `

    const avgAndStddev = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CommonServiceAvgAndStandardDeviationEntity[]>(
        agvAndStddevQuery,
      )

    for (const item of avgAndStddev) {
      const { commonServiceId, stddevInUsd, avgInUsd } = item

      const upperControlLimit =
        avgInUsd + stddevInUsd * this.DEFAULT_DELTA_CONTROL_LIMIT

      const lowerControlLimit =
        avgInUsd - stddevInUsd * this.DEFAULT_DELTA_CONTROL_LIMIT

      const cost = commonServiceMapYesterdayCost[commonServiceId]
      const sampleSize = commonServiceMapSampleSize[commonServiceId]

      if (cost !== undefined && sampleSize !== undefined) {
        const isAnomaly = cost < lowerControlLimit || cost > upperControlLimit
        const isExisted = await this.prisma.costDailyByCommonService.findFirst({
          where: {
            commonServiceId: commonServiceId,
            date: yesterday,
          },
        })
        if (isExisted) {
          await this.prisma.costDailyByCommonService.update({
            where: {
              UQ_CostDailyCommonService_CommonServiceId_Datetime: {
                commonServiceId: commonServiceId,
                date: yesterday,
              },
            },
            data: {
              averageInUsd: Number(avgInUsd.toFixed(4)),
              standardDeviation: Number(stddevInUsd.toFixed(4)),
              isAnomaly,
              upperControlLimit,
              lowerControlLimit,
              sampleSize,
            },
          })
        }
      }
    }
  }

  getAllocatedResourceQuery(
    orgId: number,
    provider: CloudProvider,
    tagType: TagType,
  ): Sql {
    return Prisma.sql`
      SELECT
        DISTINCT(rd.id),
        tm."createdAt"
      FROM
        cloud_provider_driver.resource_data rd
      LEFT JOIN cloud_provider_driver.job_info ji
        ON
        rd."jobInfoId" = ji.id
      LEFT JOIN cloud_provider_driver.integration i
      ON
        ji."integrationId" = i.id
      LEFT JOIN cloud_provider_driver.product_mapping pm
          ON
        rd.id = pm."resourceDataId"
      LEFT JOIN cloud_provider_driver.tag_mapping tm
          ON
        rd.id = tm."resourceDataId"
      LEFT JOIN cloud_provider_driver.tag t
          ON
        tm."tagId" = t.id
      WHERE
        pm."orgId" = ${orgId}
        AND i.provider::TEXT = ${provider}
        AND t."type"::TEXT = ${tagType}
      GROUP BY
        rd.id,
        ji.id,
        tm."createdAt"
    `
  }

  async getAwsAllocatedResourceData(orgId): Promise<
    {
      id: number
      createdAt: Date
    }[]
  > {
    // idea: get allocated resource data with tag type = DISCOVERY and USER_DEFINE
    // find the resource which in USER_DEFINE but not in DISCOVERY

    const awsDiscoveryAllocateResourceQuery = this.getAllocatedResourceQuery(
      orgId,
      CloudProvider.AWS,
      TagType.AUTO_DISCOVERY,
    )

    const awsDiscoveryAllocateResourceResults = await this.prisma
      .connectSlaveDB()
      .$queryRaw<
        {
          id: number
          createdAt: Date
        }[]
      >(awsDiscoveryAllocateResourceQuery)

    const awsUserDefinedAllocateResourceQuery = this.getAllocatedResourceQuery(
      orgId,
      CloudProvider.AWS,
      TagType.USER_DEFINE,
    )

    const awsUserDefinedAllocateResourceResults = await this.prisma.$queryRaw<
      {
        id: number
        createdAt: Date
      }[]
    >(awsUserDefinedAllocateResourceQuery)

    // take resource from awsUserDefinedAllocateResourceResults not in awsDiscoveryAllocateResourceResults
    const awsUnallocatedRd = awsUserDefinedAllocateResourceResults.filter(
      (item) =>
        !awsDiscoveryAllocateResourceResults.find(
          (discoveryItem) => discoveryItem.id === item.id,
        ),
    )

    // if same id, take the min createAt
    const result = awsUnallocatedRd.reduce((acc, item) => {
      const existedItem = acc.find((accItem) => accItem.id === item.id)
      if (!existedItem) {
        return [...acc, item]
      }
      if (existedItem.createdAt > item.createdAt) {
        return acc.map((accItem) => (accItem.id === item.id ? item : accItem))
      }
      return acc
    }, [])

    return result
  }

  async createManyUnAllocatedCost(
    orgId: number,
    isSyncHistory = false,
    dateRange?: DateRange,
  ): Promise<void> {
    // get the first day of current month because TAX of AWS change every day in the current month
    let fromDate = moment.utc().startOf('month').toDate()

    const unAllocatedCSIdQuery = Prisma.sql`
    SELECT id
    FROM platform_iam."CommonService" cs
    WHERE cs."organizationId" = ${orgId}
    AND cs."isDeleted" = FALSE
    AND cs."type"::TEXT = ${ProductTypeEnum.UNALLOCATED}
    `

    const unAllocatedCSIdResults = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ id: number }[]>(unAllocatedCSIdQuery)
    const unAllocatedCSId = unAllocatedCSIdResults[0]?.id

    if (!unAllocatedCSId) {
      return
    }

    // ? 1. Sync history on first time
    const isSyncFirstTime =
      !(await this.prisma.costDailyByCommonService.findFirst({
        where: {
          orgId,
          commonServiceId: {
            in: unAllocatedCSId,
          },
        },
      }))

    if (isSyncHistory || isSyncFirstTime) {
      fromDate = moment
        .utc()
        .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
        .startOf('month')
        .toDate()
    }

    const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()

    let endDate =
      dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday
    const startDate = dateRange?.from || fromDate

    const costCSFetchFromAWS: CommonServiceCostDailyEntity[] =
      await ProductUtils.calculateUnallocatedCost(
        orgId,
        unAllocatedCSIdResults[0].id,
        {
          from: startDate,
          to: endDate,
        },
        this.prisma,
        this.redisCacheService,
        this.logger,
        this.cloudAuthAwsService,
      )

    const awsAllocatedRd = await this.getAwsAllocatedResourceData(orgId)

    while (
      moment
        .utc(startDate)
        .startOf('day')
        .isBefore(moment.utc(endDate).startOf('day'))
    ) {
      const startDateTraveler = Time.getBackwardDate(endDate, startDate, 1)
      dateRange = {
        from: startDateTraveler,
        to: endDate,
      }

      const awsAllocatedRdByDate = awsAllocatedRd.filter(
        (item) => item.createdAt <= dateRange.from,
      )

      const rdIdsConditionQuery =
        awsAllocatedRdByDate.length > 0
          ? Prisma.sql`
        AND rd.id IN (${Prisma.join(
          awsAllocatedRdByDate.map((item) => item.id),
        )})
      `
          : Prisma.empty

      const awsAllocatedCostQuery = Prisma.sql`
      SELECT
        sum(cd."amountInUsd") AS "actualCostInUsd",
        sum(cd."onDemandCost") AS "onDemandCostInUsd",
        cd."startDate" AS "date"
      FROM
        cloud_provider_driver.cost_daily cd
      JOIN cloud_provider_driver.job_info cdji ON
        cdji.id = cd."jobInfoId"
      JOIN cloud_provider_driver.integration cdi ON
        cdi.id = cdji."integrationId"
      JOIN cloud_provider_driver.resource_data rd ON
        lower(rd."cloudId") = lower(cd."cloudId")
      JOIN cloud_provider_driver.job_info rdji ON
        rdji.id = rd."jobInfoId"
      JOIN cloud_provider_driver.integration rdi ON
        rdi.id = rdji."integrationId"
        AND rdi."orgId" = cdi."orgId"
      WHERE
        cdi."orgId" = ${orgId}
        AND rdi.provider::TEXT = ${CloudProvider.AWS}
        AND cd."startDate" >= ${dateRange.from}
        AND cd."startDate" < ${dateRange.to}
        ${rdIdsConditionQuery}
      GROUP BY
        cd."startDate"
      `

      const awsAllocatedCost =
        awsAllocatedRdByDate.length > 0
          ? await this.prisma.connectSlaveDB().$queryRaw<
              {
                actualCostInUsd: number
                onDemandCostInUsd: number
                date: Date
              }[]
            >(awsAllocatedCostQuery)
          : []

      const transformAwsUnallocatedCost = awsAllocatedCost.map((item) => ({
        commonServiceId: unAllocatedCSId,
        onDemandCost: item.onDemandCostInUsd || 0,
        cost: item.actualCostInUsd || 0,
        date: item.date,
        provider: CloudProvider.AWS,
        resourceDrilldownId: null,
        resourceDrilldownType: null,
      }))

      // cost from aws truncated by date
      const costFromAWS = costCSFetchFromAWS.filter(
        (item) => item.date >= dateRange.from && item.date <= dateRange.to,
      )

      if (!transformAwsUnallocatedCost?.length && !costFromAWS?.length) {
        endDate = startDateTraveler
        continue
      }
      const resourceCosts = [...costFromAWS]

      this.logger.log({
        describe: '_resourceCosts',
        costProductFetchFromAWS: costFromAWS.length,
        resourceCosts: resourceCosts.length,
      })

      const allocatedObj: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateInput
      > = transformAwsUnallocatedCost.reduce((result, resourceCost) => {
        const key = `${resourceCost.commonServiceId}${moment
          .utc(resourceCost.date)
          .format(DATE_FORMAT.DATE)}`

        const currentResourceTrueCost = resourceCost?.cost || 0
        const existedResourceTrueCost = result[key]?.actualCostInUsd || 0

        const actualCostInUsd =
          currentResourceTrueCost + existedResourceTrueCost

        const currentResourceOnDemandCost = resourceCost?.onDemandCost || 0

        const existedResourceOnDemandCost = result[key]?.onDemandCostInUsd || 0

        const onDemandCostInUsd =
          currentResourceOnDemandCost + existedResourceOnDemandCost

        const newRecord: Record<
          string,
          Prisma.CostDailyByCommonServiceCreateInput
        > = {
          [key]: {
            orgId,
            commonServiceId: resourceCost.commonServiceId,
            actualCostInUsd,
            onDemandCostInUsd,
            potentialSaving: 0,
            computeCost: 0,
            storageCost: 0,
            networkCost: 0,
            paasCost: 0,
            restCost: 0,
            date: moment.utc(resourceCost.date).toDate(),
            currencyUnit: CurrencyUnit.USD,
          },
        }

        result = {
          ...result,
          ...newRecord,
        }

        return result
      }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateInput>)

      // ? 12. Make common service id and date mapping with the cost daily by common service
      const resourceObj: Record<
        string,
        Prisma.CostDailyByCommonServiceCreateInput
      > = resourceCosts.reduce((result, resourceCost) => {
        const key = `${resourceCost.commonServiceId}${moment
          .utc(resourceCost.date)
          .format(DATE_FORMAT.DATE)}`

        const existedResourceActualCost = resourceCost?.cost || 0
        const allocatedResourceActualCost =
          allocatedObj[key]?.actualCostInUsd || 0
        const allocatedResourceOnDemandCost =
          allocatedObj[key]?.onDemandCostInUsd || 0

        const actualCostInUsd =
          existedResourceActualCost - allocatedResourceActualCost

        const onDemandCostInUsd =
          resourceCost?.onDemandCost - allocatedResourceOnDemandCost

        const newRecord: Record<
          string,
          Prisma.CostDailyByCommonServiceCreateInput
        > = {
          [key]: {
            orgId,
            commonServiceId: resourceCost.commonServiceId,
            actualCostInUsd,
            onDemandCostInUsd,
            potentialSaving: 0,
            computeCost: 0,
            storageCost: 0,
            networkCost: 0,
            paasCost: 0,
            restCost: 0,
            date: moment.utc(resourceCost.date).toDate(),
            currencyUnit: CurrencyUnit.USD,
          },
        }

        result = {
          ...result,
          ...newRecord,
        }

        return result
      }, {} as Record<string, Prisma.CostDailyByCommonServiceCreateInput>)

      const commonServiceObj = { ...resourceObj }

      const batchOperations: Prisma.PrismaPromise<any>[] = []

      for (const commonService of Object.values(commonServiceObj)) {
        // ? 14. Insert or update cost daily by common service
        const upsertQuery = this.prisma.costDailyByCommonService.upsert({
          where: {
            UQ_CostDailyCommonService_CommonServiceId_Datetime: {
              commonServiceId: commonService.commonServiceId,
              date: commonService.date,
            },
          },
          create: commonService,
          update: {
            actualCostInUsd: commonService.actualCostInUsd,
            onDemandCostInUsd: commonService.onDemandCostInUsd,
            potentialSaving: commonService.potentialSaving,
            computeCost: commonService.computeCost,
            storageCost: commonService.storageCost,
            networkCost: commonService.networkCost,
            paasCost: commonService.paasCost,
            restCost: commonService.restCost,
          },
        })

        batchOperations.push(upsertQuery)
      }

      await this.prisma.$transaction(batchOperations)
      endDate = startDateTraveler
    }
  }
}
