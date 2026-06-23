import {
  CostAllocationTagStatus,
  CostAllocationTagType,
  CostExplorerClient,
  Dimension,
  Expression,
  GetCostAndUsageCommand,
  GetCostAndUsageCommandInput,
  GetCostAndUsageCommandOutput,
  Granularity,
  ListCostAllocationTagsCommand,
  Metric,
  ResultByTime,
} from '@aws-sdk/client-cost-explorer'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CACHE_COST_AWS_GROUP_BY_CHARGE_TYPE,
  CACHE_TAGS_AWS,
} from '@common/constants/redis-cache-key.constants'
import { UNTAGGED_VALUE } from '@common/constants/resource-data.constant'
import { DateRange } from '@common/entities/date-range.entity'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { ScopeFilterType } from '@common/types/scope-filter'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { CommonServiceCostDailyEntity } from '@modules/snapshot-common-service/entities/common-service.entity'
import get from 'lodash/get'
import includes from 'lodash/includes'
import isArray from 'lodash/isArray'
import reject from 'lodash/reject'
import cloneDeep from 'lodash/cloneDeep'
import {
  CostProductEntity,
  ProductCostDailyEntity,
} from '@modules/snapshot-product/entities/product.entity'
import { InternalServerErrorException, Logger } from '@nestjs/common'
import {
  ResourceDataState,
  PerspectiveHealth,
  CloudProvider,
  Prisma,
  Integration,
  IntegrationType,
} from '@prisma/client'
import isEmpty from 'lodash/isEmpty'

import moment from 'moment'
import { DATE_FORMAT, DURATION } from '@common/constants/time.constant'
import { ENV_DEPLOY } from '@common/enums/utils.enum'
import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'
import { tag } from 'tencentcloud-sdk-nodejs'
import {
  COST_AND_USAGE_CONDITION_COLUMN_MAPPING,
  COST_AND_USAGE_CONDITION_COLUMN_INSENSITIVE,
} from '@modules/cost-and-usage/constants/cost-and-usage.constant'
import IntegrationUtils from '@utils/integration.utils'
import PrismaUtils from './prisma'
import { LineItemFilter } from '../modules/cost-and-usage/dto/find-many-line-item-input'

namespace ProductUtils {
  const convertFilterConditionToGetTax = (paramsFilter) => {
    // Check if there are conditions in the And array
    if (paramsFilter && isArray(paramsFilter.And)) {
      // Remove the condition for 'Tax' service if exists
      paramsFilter.And = reject(
        paramsFilter.And,
        (condition) =>
          get(condition, 'Not.Dimensions.Key') === 'SERVICE' &&
          includes(get(condition, 'Not.Dimensions.Values'), 'Tax'),
      )

      // Add the condition for 'Tax' service
      paramsFilter.And.push({
        Dimensions: {
          Key: 'SERVICE',
          Values: ['Tax'],
        },
      })
    } else {
      // If no conditions exist, create a new And array
      paramsFilter = {
        Dimensions: {
          Key: 'SERVICE',
          Values: ['Tax'],
        },
      }
    }

    return paramsFilter
  }

  export const getProductHealthStatus = (data: any[]): string => {
    const assetCountByStatus = {
      [ResourceDataState.RUNNING]: 0,
      [ResourceDataState.STOPPED]: 0,
      [ResourceDataState.UNKNOWN]: 0,
    }
    for (const item of data) {
      const status = item?.status
      switch (status) {
        case ResourceDataState.RUNNING: {
          assetCountByStatus[status] = item?.count || 0
          break
        }

        case ResourceDataState.STOPPED: {
          assetCountByStatus[status] = item?.count || 0
          break
        }

        case ResourceDataState.UNKNOWN: {
          assetCountByStatus[status] = item?.count || 0
          break
        }

        default:
          break
      }
    }

    if (assetCountByStatus[ResourceDataState.STOPPED] > 0) {
      return PerspectiveHealth.STOPPED
    }

    if (assetCountByStatus[ResourceDataState.UNKNOWN] > 0) {
      return PerspectiveHealth.ALERTS
    }

    return PerspectiveHealth.HEALTHY
  }

  export function mergeCostFromAWSConsoleAndAssetsLevel(
    consoleCostList: CostProductEntity[],
    assetsCostList: ProductCostDailyEntity[],
  ) {
    const mergedCostList: ProductCostDailyEntity[] = []
    for (const consoleCost of consoleCostList) {
      const assetsCost = assetsCostList.find(
        (item) =>
          item.productId === consoleCost.productId &&
          moment(item.date).isSame(moment(consoleCost.date), 'day'),
      )
      mergedCostList.push({
        productId: consoleCost.productId,
        date: consoleCost.date,
        cost: consoleCost.cost + (assetsCost?.cost || 0),
        onDemandCost:
          consoleCost.onDemandCost + (assetsCost?.onDemandCost || 0),
        resourceDrilldownId: assetsCost?.resourceDrilldownId || null,
        resourceDrilldownType: assetsCost?.resourceDrilldownType || null,
        provider: assetsCost?.provider || CloudProvider.AWS,
      })
    }
    return mergedCostList
  }

  export async function findAllAWSIntegrationsForPerspective(
    orgId: number,
    prisma: PrismaService,
  ): Promise<Integration[]> {
    let integration: Integration[]
    try {
      integration = await prisma.integration.findMany({
        where: {
          orgId,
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

  export function sumMultipleNetUnblendedAWSCostExplorer(
    initList: ResultByTime[],
    costFromAWS: GetCostAndUsageCommandOutput,
  ) {
    if (initList.length === 0) {
      initList.push(...costFromAWS.ResultsByTime)
    } else {
      // merge cost from currentCostFromAWS and prevCostResponsew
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

  export function sumMultipleUnblendedAWSCostExplorer(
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

  export function sumMultipleTaxAWSCostExplorer(
    initList: ResultByTime[],
    costFromAWS: GetCostAndUsageCommandOutput,
  ) {
    if (initList.length === 0) {
      initList.push(...costFromAWS.ResultsByTime)
    } else {
      // merge cost from currentCostFromAWS and prevCostResponse
      initList.forEach((item, index) => {
        item.Total.BlendedCost.Amount = (
          Number.parseFloat(item?.Total?.BlendedCost?.Amount || '0') +
          Number.parseFloat(
            costFromAWS?.ResultsByTime?.[index]?.Total?.BlendedCost?.Amount ||
              '0',
          )
        ).toString()
      })
    }
    return initList
  }

  export async function calculateCostFromAWSConsole(
    id: number,
    orgId: number,
    period: DateRange,
    prisma: PrismaService,
    redisCacheService: RedisCacheService,
    logger: Logger,
    cloudAuthAwsService: CloudAuthAwsService,
    isCommonServices?: boolean,
  ): Promise<{
    unblendedCost: ResultByTime[]
    netUnblendedCost: ResultByTime[]
    taxCost: ResultByTime[]
  }> {
    const currentPeriodParams = {
      from: moment.utc(period.from).format('YYYY-MM-DD'),
      to: moment.utc(period.to).format('YYYY-MM-DD'),
    }

    const rulesQuery = isCommonServices
      ? Prisma.sql`
      SELECT
        pfr."type" AS "type",
        pfr."operator",
        pfr."values" AS "values"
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
        AND cs.id = ${id}
        AND cs."isDeleted" = FALSE
    `
      : Prisma.sql`
      SELECT
        pfr."type" AS "type",
        pfr."operator",
        pfr."values" AS "values"
      FROM
        platform_iam."Product" p
      LEFT JOIN platform_iam."ProductFilterScope" pfs
      ON
        pfs."productId" = p.id
      LEFT JOIN platform_iam."ProductFilterRule" pfr
      ON
        pfs.id = pfr."productFilterScopeId"
      WHERE
        p."organizationId" = ${orgId}
        AND p.id = ${id}
        AND p."isDeleted" = FALSE
    `
    const entityRuleValues: ScopeFilterType[] | null = await prisma
      .connectSlaveDB()
      .$queryRaw(rulesQuery)

    if (!entityRuleValues || entityRuleValues.length === 0)
      return {
        unblendedCost: [],
        netUnblendedCost: [],
        taxCost: [],
      }

    let unblendedCost: ResultByTime[] = []
    let netUnblendedCost: ResultByTime[] = []
    const taxCost: ResultByTime[] = []

    // TODO: cover IS_NOT case
    // if rules contain account and account tag, then take chosen accounts to fetch

    const integrations: Integration[] =
      await findAllAWSIntegrationsForPerspective(orgId, prisma)

    for (const integration of integrations) {
      try {
        let filterQueryForConsole = await buildCostWithoutTaxParamForAWS(
          entityRuleValues,
          orgId,
          prisma,
          redisCacheService,
          logger,
          cloudAuthAwsService,
          integration,
        )

        if (
          isEmpty(filterQueryForConsole) &&
          entityRuleValues.length === 1 &&
          entityRuleValues[0].type === ScopeTypeEnum.PROVIDER &&
          (entityRuleValues[0].values as string[]).includes(
            CloudProvider.AWS as string,
          ) &&
          entityRuleValues[0].operator === ScopeOperatorEnum.IS
        ) {
          filterQueryForConsole = undefined
        } else if (isEmpty(filterQueryForConsole)) {
          continue
        } else if (filterQueryForConsole.And.length === 0) {
          filterQueryForConsole = undefined
        } else if (filterQueryForConsole.And.length === 1) {
          filterQueryForConsole = filterQueryForConsole.And[0]
        }

        const termCostParams = {
          TimePeriod: {
            Start: currentPeriodParams.from,
            End: currentPeriodParams.to, // AWS SDK use the start of end date
          },
          Granularity: Granularity.DAILY,
        }

        const getNetUnblendedCostParams: GetCostAndUsageCommandInput = {
          ...termCostParams,
          Metrics: [Metric.NET_UNBLENDED_COST],
          Filter: filterQueryForConsole,
        }

        const getUnblendedCostParams: GetCostAndUsageCommandInput = {
          ...termCostParams,
          Metrics: [Metric.UNBLENDED_COST],
          Filter: filterQueryForConsole,
        }

        if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
          logger.debug({
            describe: '_calculateCostFromAWSConsole',
            orgId,
            integrationId: integration.id,
            id,
            getNetUnblendedCostParams: JSON.stringify(
              getNetUnblendedCostParams,
            ),
            getUnblendedCostParams: JSON.stringify(getUnblendedCostParams),
          })
        }

        const credentials = await cloudAuthAwsService.getAwsCredentials(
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

        const [netUnblendedCostResponse, unblendedCostResponse] =
          await Promise.all([
            client.send(netUnblendedCostCommand),
            client.send(unblendedCostCommand),
          ])

        unblendedCost = sumMultipleUnblendedAWSCostExplorer(
          unblendedCost,
          unblendedCostResponse,
        )

        netUnblendedCost = sumMultipleNetUnblendedAWSCostExplorer(
          netUnblendedCost,
          netUnblendedCostResponse,
        )
      } catch (err) {
        logger.warn(err)
      }
    }
    return {
      unblendedCost,
      netUnblendedCost,
      taxCost,
    }
  }

  export async function fetchUnAllocatedCostFromAWSConsole(
    id: number,
    orgId: number,
    period: DateRange,
    prisma: PrismaService,
    redisCacheService: RedisCacheService,
    logger: Logger,
    cloudAuthAwsService: CloudAuthAwsService,
  ): Promise<{
    unblendedCost: ResultByTime[]
    netUnblendedCost: ResultByTime[]
    taxCost: ResultByTime[]
  }> {
    const currentPeriodParams = {
      from: moment.utc(period.from).format('YYYY-MM-DD'),
      to: moment.utc(period.to).format('YYYY-MM-DD'),
    }

    let unblendedCost: ResultByTime[] = []
    let netUnblendedCost: ResultByTime[] = []
    let taxCost: ResultByTime[] = []

    const integrations: Integration[] =
      await findAllAWSIntegrationsForPerspective(orgId, prisma)

    for (const integration of integrations) {
      try {
        let filterQueryForConsole =
          await buildUnallocatedCostWithoutTaxParamForAWS(
            orgId,
            prisma,
            redisCacheService,
            logger,
            cloudAuthAwsService,
            integration.id,
          )

        if (isEmpty(filterQueryForConsole)) {
          continue
        }

        if (filterQueryForConsole.And?.length === 0) {
          filterQueryForConsole = undefined
        } else if (filterQueryForConsole.And?.length === 1) {
          filterQueryForConsole = filterQueryForConsole.And[0]
        }

        const termCostParams = {
          TimePeriod: {
            Start: currentPeriodParams.from,
            End: currentPeriodParams.to, // AWS SDK use the start of end date
          },
          Granularity: Granularity.DAILY,
        }

        const getNetUnblendedCostParams: GetCostAndUsageCommandInput = {
          ...termCostParams,
          Metrics: [Metric.NET_UNBLENDED_COST],
          Filter: filterQueryForConsole,
        }

        const getUnblendedCostParams: GetCostAndUsageCommandInput = {
          ...termCostParams,
          Metrics: [Metric.UNBLENDED_COST],
          Filter: filterQueryForConsole,
        }

        const taxCostParams: GetCostAndUsageCommandInput = {
          ...termCostParams,
          Metrics: [Metric.BLENDED_COST],
          Filter: convertFilterConditionToGetTax(
            cloneDeep(filterQueryForConsole),
          ),
        }

        const credentials = await cloudAuthAwsService.getAwsCredentials(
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

        const taxCostCommand = new GetCostAndUsageCommand(taxCostParams)

        const netUnblendedCostResponse = await client.send(
          netUnblendedCostCommand,
        )

        const unblendedCostResponse = await client.send(unblendedCostCommand)

        const taxCostReponse = await client.send(taxCostCommand)
        unblendedCost = sumMultipleUnblendedAWSCostExplorer(
          unblendedCost,
          unblendedCostResponse,
        )

        netUnblendedCost = sumMultipleNetUnblendedAWSCostExplorer(
          netUnblendedCost,
          netUnblendedCostResponse,
        )

        taxCost = sumMultipleTaxAWSCostExplorer(taxCost, taxCostReponse)
      } catch (err) {
        logger.warn(err)
      }
    }
    return {
      unblendedCost,
      netUnblendedCost,
      taxCost,
    }
  }

  export async function calculateUnallocatedCost(
    orgId: number,
    csId: number,
    period: DateRange,
    prisma: PrismaService,
    redisCacheService: RedisCacheService,
    logger: Logger,
    cloudAuthAwsService: CloudAuthAwsService,
  ): Promise<CommonServiceCostDailyEntity[]> {
    const costFromAWSConsole: CommonServiceCostDailyEntity[] = []

    // // AWS take the next date for query
    period.to = moment(period.to).add(1, 'day').toDate()
    const transformResult: CommonServiceCostDailyEntity[] = []
    const { unblendedCost, netUnblendedCost, taxCost } =
      await fetchUnAllocatedCostFromAWSConsole(
        csId,
        orgId,
        period,
        prisma,
        redisCacheService,
        logger,
        cloudAuthAwsService,
      )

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

        const tax = Number.parseFloat(
          taxCost?.[i]?.Total?.BlendedCost?.Amount || '0',
        )

        const baseObj = {
          cost,
          onDemandCost,
          tax,
          // convert date to 2024-02-09 00:00:00.000
          date: moment.utc(unblendedCost[i].TimePeriod.Start).toDate(),
          provider: CloudProvider.AWS,
          resourceDrilldownId: null,
          resourceDrilldownType: null,
        }

        const obj: CommonServiceCostDailyEntity = {
          commonServiceId: csId,
          ...baseObj,
        }
        transformResult.push(obj)
      }
      costFromAWSConsole.push(...transformResult)
    }

    return costFromAWSConsole
  }

  export async function calculateCostFromAWSConsoleFromProducts(
    orgId: number,
    productIds: number[],
    period: DateRange,
    prisma: PrismaService,
    redisCacheService: RedisCacheService,
    logger: Logger,
    cloudAuthAwsService: CloudAuthAwsService,
    isCommonServices?: boolean,
  ): Promise<(ProductCostDailyEntity | CommonServiceCostDailyEntity)[]> {
    const costFromAWSConsole: (
      | ProductCostDailyEntity
      | CommonServiceCostDailyEntity
    )[] = []

    // // AWS take the next date for query
    period.to = moment(period.to).add(1, 'day').toDate()

    await Promise.all(
      productIds.map(async (productId) => {
        const transformResult: (
          | ProductCostDailyEntity
          | CommonServiceCostDailyEntity
        )[] = []
        const { unblendedCost, netUnblendedCost, taxCost } =
          await calculateCostFromAWSConsole(
            productId,
            orgId,
            period,
            prisma,
            redisCacheService,
            logger,
            cloudAuthAwsService,
            isCommonServices,
          )
        if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
          logger.log({
            describe: '_calculateCostFromAWSConsoleFromProducts',
            // index: i,
            total: productIds.length,
            productId,
            period,
            unblendedCost: unblendedCost.length,
            netUnblendedCost: netUnblendedCost.length,
          })
        }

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

            const tax = Number.parseFloat(
              taxCost?.[i]?.Total?.BlendedCost?.Amount || '0',
            )

            const baseObj = {
              cost,
              onDemandCost,
              tax,
              // convert date to 2024-02-09 00:00:00.000
              date: moment.utc(unblendedCost[i].TimePeriod.Start).toDate(),
              provider: CloudProvider.AWS,
              resourceDrilldownId: null,
              resourceDrilldownType: null,
            }

            const obj: ProductCostDailyEntity | CommonServiceCostDailyEntity =
              isCommonServices
                ? {
                    commonServiceId: productId,
                    ...baseObj,
                  }
                : {
                    productId: productId,
                    ...baseObj,
                  }
            transformResult.push(obj)
          }
          costFromAWSConsole.push(...transformResult)
        }
      }),
    )

    return costFromAWSConsole
  }

  export async function listAccountAWS(
    orgId: number,
    values: number[],
    prisma: PrismaService,
  ) {
    return await prisma.integration.findMany({
      select: {
        cloudIdentity: true,
      },
      where: {
        orgId,
        isDeleted: false,
        id: {
          in: values,
        },
        provider: CloudProvider.AWS,
      },
    })
  }

  export async function isCalculatedByAssetsLevel(
    entityRuleValues: ScopeFilterType[],
    orgId: number,
    prisma: PrismaService,
  ): Promise<boolean> {
    for (const item of entityRuleValues) {
      if (item.type === ScopeTypeEnum.ACCOUNT) {
        return (
          (await listAccountAWS(orgId, item.values as number[], prisma))
            .length === 0
        )
      }

      if (item.type === ScopeTypeEnum.PROVIDER) {
        return !(item.values as string[]).includes(CloudProvider.AWS)
      }

      if (
        item.type === null ||
        item.type === ScopeTypeEnum.ASSET ||
        item.type === ScopeTypeEnum.CATEGORY
      ) {
        return true
      }

      if (item.type === ScopeTypeEnum.ACCOUNT_TAG) {
        const awsAccountTags = await prisma.accountTagMapping.findMany({
          where: {
            tagId: {
              in: item.values as number[],
            },
            intergration: {
              provider: CloudProvider.AWS,
              isDeleted: false,
            },
          },
        })
        return awsAccountTags.length === 0
      }

      if (item.type === ScopeTypeEnum.TAG) {
        if (
          (item.values as number[]).includes(UNTAGGED_VALUE) &&
          entityRuleValues.some(
            (item) =>
              item.type === ScopeTypeEnum.PROVIDER &&
              (item.values as string[]).includes(CloudProvider.AWS) &&
              item.operator === ScopeOperatorEnum.IS,
          )
        ) {
          return false
        }

        if ((item.values as number[]).includes(UNTAGGED_VALUE)) {
          return true
        }
        const tagCount = await prisma.tag.count({
          where: {
            id: {
              in: item.values as number[],
            },
          },
        })
        return tagCount <= 0
      }
    }
    return false
  }

  export async function getExcludeAWSRecordTypeListByOrg(
    orgId: number,
    prisma: PrismaService,
    logger: Logger,
    redisCacheService: RedisCacheService,
    cloudAuthAwsService: CloudAuthAwsService,
    period?: {
      from: string
      to: string
    },
    paramsFilter?: Expression,
  ): Promise<string[]> {
    const integrations = await findAllAWSIntegrationsForPerspective(
      orgId,
      prisma,
    )
    if (!period) {
      period = {
        from: moment.utc().startOf('month').format('YYYY-MM-DD'),
        to: moment.utc().format('YYYY-MM-DD'),
      }
    }

    const excludeList = []

    const params: GetCostAndUsageCommandInput = {
      TimePeriod: {
        Start: period.from,
        End: period.to,
      },
      Granularity: 'MONTHLY',
      Metrics: ['UnblendedCost'],
      GroupBy: [
        {
          Type: 'DIMENSION',
          Key: 'RECORD_TYPE',
        },
      ],
      Filter: paramsFilter,
    }
    const command = new GetCostAndUsageCommand(params)

    for (const integration of integrations) {
      try {
        const cacheKey = `${CACHE_COST_AWS_GROUP_BY_CHARGE_TYPE}-${orgId}-${integration.id}`

        const awsTagCache: ResultByTime = await redisCacheService.get(cacheKey)

        if (awsTagCache) {
          awsTagCache.Groups.forEach((group) => {
            const { Keys, Metrics } = group
            if (Number.parseFloat(Metrics.UnblendedCost.Amount) < 0) {
              excludeList.push(...Keys)
            }
          })
        }

        const credentials = await cloudAuthAwsService.getAwsCredentials(
          integration,
        )
        const client = new CostExplorerClient({
          region: AwsRegionsEnum.VIRGINIA,
          credentials: credentials,
        })

        const res = await client.send(command)
        const { ResultsByTime } = res

        await redisCacheService.set(cacheKey, ResultsByTime[0], {
          ttl: DURATION._1_DAY_S,
        })
        ResultsByTime[0].Groups.forEach((group) => {
          const { Keys, Metrics } = group
          if (Number.parseFloat(Metrics.UnblendedCost.Amount) < 0) {
            excludeList.push(...Keys)
          }
        })
      } catch (e) {
        logger.warn(e)
      }
    }

    const uniqueExcludeList = excludeList.filter(
      (value, index, self) => self.indexOf(value) === index,
    )

    return uniqueExcludeList
  }
  export async function getAllTagKeyAWSConsole(
    cloudAuthAwsService: CloudAuthAwsService,
    redisCacheService: RedisCacheService,
    logger: Logger,
    orgId: number,
    integration?: Integration,
  ): Promise<string[]> {
    const cacheKey = `${CACHE_TAGS_AWS}-${orgId}-${integration.id}`

    try {
      const credentials = await cloudAuthAwsService.getAwsCredentials(
        integration,
      )

      const tagKeyList = []

      const client = new CostExplorerClient({
        region: AwsRegionsEnum.VIRGINIA,
        credentials: credentials,
      })

      const keyInput = {
        Status: CostAllocationTagStatus.ACTIVE,
        Type: CostAllocationTagType.USER_DEFINED,
        NextToken: undefined,
      }

      const keyCmd = new ListCostAllocationTagsCommand(keyInput)

      do {
        const response = await client.send(keyCmd)
        tagKeyList.push(...response.CostAllocationTags.map((tag) => tag.TagKey))
        keyInput.NextToken = response.NextToken
      } while (keyInput.NextToken)

      await redisCacheService.set(cacheKey, tagKeyList, {
        ttl: DURATION._1_DAY_S,
      })

      return tagKeyList
    } catch (error) {
      logger.warn('Failed on getKeyAWSConsole: ', error)
    }
  }

  export async function buildUnallocatedFilter(
    orgId: number,
    operator: ScopeOperatorEnum,
    prisma: PrismaService,
  ) {
    if (orgId === Number(process.env.DRL_ORG_ID)) {
      const filter: Expression =
        operator === ScopeOperatorEnum.IS
          ? {
              Tags: {
                Key: 'Project',
                Values: [''], // '' = not have Project tag key
              },
            }
          : {
              Not: {
                Tags: {
                  Key: 'Project',
                  Values: [''],
                },
              },
            }

      return filter
    }

    let allocatedTags = []

    const allocatedTagQuery = Prisma.sql`
      SELECT DISTINCT (pfr."values" )
      FROM platform_iam."ProductFilterRule" pfr
      LEFT JOIN platform_iam."ProductFilterScope" pfs
      ON pfr."productFilterScopeId" = pfs.id
      LEFT JOIN platform_iam."Product" p
      ON p.id = pfs."productId"
      WHERE p."organizationId" = ${orgId}
      AND p."isDeleted" = FALSE
      AND pfr."type"::TEXT = ${ScopeTypeEnum.TAG}
      AND pfr."operator"::TEXT = ${ScopeOperatorEnum.IS}
    `
    const allocatedTagsResults: {
      values: number[]
    }[] = await prisma.connectSlaveDB().$queryRaw(allocatedTagQuery)

    allocatedTagsResults.forEach((item) => {
      item.values = item.values.filter((value) => value !== UNTAGGED_VALUE)
      allocatedTags.push(...item.values)
    })

    // remove duplicate value
    allocatedTags = allocatedTags.filter(
      (value, index, self) => self.indexOf(value) === index,
    )

    const tagKeyValue = await prisma.tag.findMany({
      select: {
        key: true,
        value: true,
      },
      where: {
        orgId,
        isDeleted: false,
        id: {
          in: allocatedTags as number[],
        },
      },
    })

    if (tagKeyValue.length === 0) {
      return undefined
    }

    // Group values by keys
    const groupedTagByKey = tagKeyValue.reduce((acc, { key, value }) => {
      acc[key] = acc[key] || []
      acc[key].push(value)
      return acc
    }, {})

    if (Object.keys(groupedTagByKey).length > 1) {
      const transformTag =
        operator === ScopeOperatorEnum.IS
          ? {
              And: Object.entries(groupedTagByKey).map(([key, values]) => ({
                Not: {
                  Tags: {
                    Key: key,
                    Values: values,
                  },
                },
              })),
            }
          : {
              And: Object.entries(groupedTagByKey).map(([key, values]) => ({
                Not: {
                  Tags: {
                    Key: key,
                    Values: values,
                  },
                },
              })),
            }
      return transformTag
    }

    const transformTag =
      operator === ScopeOperatorEnum.IS
        ? {
            Tags: {
              Key: Object.keys(groupedTagByKey)[0],
              Values: Object.values(groupedTagByKey)[0],
            },
          }
        : {
            Not: {
              Tags: {
                Key: Object.keys(groupedTagByKey)[0],
                Values: Object.values(groupedTagByKey)[0],
              },
            },
          }
    return transformTag
  }

  export async function buildAllocatedFilter(
    prisma: PrismaService,
    orgId: number,
    operator: ScopeOperatorEnum,
    values: number[] | string[],
    awsTagCache: any,
  ) {
    let tagKeyValue = await prisma.tag.findMany({
      select: {
        key: true,
        value: true,
      },
      where: {
        orgId,
        isDeleted: false,
        id: {
          in: values as number[],
        },
        tagMapping: {
          some: {
            resourceData: {
              jobInfo: {
                integration: {
                  provider: CloudProvider.AWS,
                  isDeleted: false,
                },
              },
            },
          },
        },
      },
    })

    // check if tag is found in cache
    const checkAwsTagKeyValue = await prisma.tag.findMany({
      select: {
        key: true,
        value: true,
      },
      where: {
        orgId,
        isDeleted: false,
        id: {
          in: values as number[],
        },
      },
    })

    if (checkAwsTagKeyValue.length > 0 && awsTagCache) {
      for (const tag of checkAwsTagKeyValue) {
        const key = tag.key?.trim()
        const value = tag.value?.trim()
        if (awsTagCache[key]?.includes(value)) {
          tagKeyValue.push(tag)
        }
      }
    }

    // remove duplicate tag
    tagKeyValue = tagKeyValue.filter(
      (value, index, self) =>
        self.findIndex(
          (item) => item.key === value.key && item.value === value.value,
        ) === index,
    )

    if (tagKeyValue.length === 0) {
      return undefined
    }

    // Group values by keys
    const groupedTagByKey = tagKeyValue.reduce((acc, { key, value }) => {
      acc[key] = acc[key] || []
      acc[key].push(value)
      return acc
    }, {})

    if (Object.keys(groupedTagByKey).length > 1) {
      const transformTag =
        operator === ScopeOperatorEnum.IS
          ? {
              Or: Object.entries(groupedTagByKey).map(([key, values]) => ({
                Tags: {
                  Key: key,
                  Values: values,
                },
              })),
            }
          : {
              Or: Object.entries(groupedTagByKey).map(([key, values]) => ({
                Not: {
                  Tags: {
                    Key: key,
                    Values: values,
                  },
                },
              })),
            }

      return transformTag
    }

    const transformTag =
      operator === ScopeOperatorEnum.IS
        ? {
            Tags: {
              Key: Object.keys(groupedTagByKey)[0],
              Values: Object.values(groupedTagByKey)[0],
            },
          }
        : {
            Not: {
              Tags: {
                Key: Object.keys(groupedTagByKey)[0],
                Values: Object.values(groupedTagByKey)[0],
              },
            },
          }

    return transformTag
  }

  export async function getTagKeyOfAwsForUntag(
    orgId: number,
    prisma: PrismaService,
    awsTagCache: any,
    cloudAuthAwsService: CloudAuthAwsService,
    integration: Integration,
    redisCacheService: RedisCacheService,
    logger: Logger,
  ): Promise<string[]> {
    let tagKeyList: string[] = []
    tagKeyList = await getAllTagKeyAWSConsole(
      cloudAuthAwsService,
      redisCacheService,
      logger,
      orgId,
      integration,
    )
    if (awsTagCache) {
      tagKeyList = awsTagCache
    } else {
      tagKeyList = await getAllTagKeyAWSConsole(
        cloudAuthAwsService,
        redisCacheService,
        logger,
        orgId,
        integration,
      )
    }

    // case user not get console tag key, then take from our db
    if (!tagKeyList) {
      const dbTagKey = await prisma.tag.findMany({
        select: {
          key: true,
        },
        where: {
          orgId,
          isDeleted: false,
          tagMapping: {
            some: {
              resourceData: {
                jobInfo: {
                  integration: {
                    provider: CloudProvider.AWS,
                    isDeleted: false,
                  },
                },
              },
            },
          },
        },
      })
      tagKeyList = dbTagKey.map((item) => item.key)
    }

    // remove cloudverse key
    tagKeyList = tagKeyList.filter((key) => key !== CloudverseTagKeyEnum.AWS)

    return tagKeyList
  }

  export async function buildUntagFilter(
    orgId: number,
    operator: ScopeOperatorEnum,
    redisCacheService: RedisCacheService,
    logger: Logger,
    cloudAuthAwsService: CloudAuthAwsService,
    integration: Integration,
    prisma: PrismaService,
  ): Promise<Expression> {
    const cacheKey = `${CACHE_TAGS_AWS}-${orgId}-${integration.id}`

    const awsTagCache = await redisCacheService.get(cacheKey)

    const tagKeyList: string[] = await getTagKeyOfAwsForUntag(
      orgId,
      prisma,
      awsTagCache,
      cloudAuthAwsService,
      integration,
      redisCacheService,
      logger,
    )
    if (tagKeyList.length === 0) {
      return undefined
    }

    if (tagKeyList.length > 1) {
      return operator === ScopeOperatorEnum.IS
        ? {
            And: tagKeyList.map((key) => ({
              Tags: {
                Key: key,
                Values: [''],
              },
            })),
          }
        : {
            And: tagKeyList.map((key) => ({
              Not: {
                Tags: {
                  Key: key,
                  Values: [''],
                },
              },
            })),
          }
    }

    return operator === ScopeOperatorEnum.IS
      ? {
          Tags: {
            Key: tagKeyList[0],
            Values: [''],
          },
        }
      : {
          Not: {
            Tags: {
              Key: tagKeyList[0],
              Values: [''],
            },
          },
        }
  }

  // TODO: Use later to store TAX of perspective only
  export async function buildCostWithoutTaxParamForAWS(
    filters: ScopeFilterType[],
    orgId: number,
    prisma: PrismaService,
    redisCacheService: RedisCacheService,
    logger: Logger,
    cloudAuthAwsService: CloudAuthAwsService,
    integration?: Integration,
  ): Promise<Expression> {
    const initialValue: Expression =
      filters.length > 0
        ? {
            And: [
              {
                Not: {
                  Dimensions: { Key: Dimension.SERVICE, Values: ['Tax'] },
                },
              },
            ],
          }
        : {}

    const createFilterParam = (
      operator: ScopeOperatorEnum,
      key: string,
      values: any[],
    ) => {
      return operator === ScopeOperatorEnum.IS
        ? { Dimensions: { Key: key, Values: values } }
        : { Not: { Dimensions: { Key: key, Values: values } } }
    }

    let query = initialValue
    // This is used for untagged case to exclude negative record type
    const excludeRecordTypeList = undefined

    for (const filter of filters) {
      const { type, operator, values } = filter
      let filterParam: any
      switch (type) {
        case ScopeTypeEnum.PROVIDER: {
          break
        }

        // TODO: This will not match to the AWS console because we using OR condition, the console use AND condition
        case ScopeTypeEnum.TAG: {
          const cacheKey = `${CACHE_TAGS_AWS}-${orgId}-${integration.id}`

          const awsTagCache = await redisCacheService.get(cacheKey)

          // is untag
          if ((values as number[]).includes(UNTAGGED_VALUE)) {
            filterParam = await buildUntagFilter(
              orgId,
              operator,
              redisCacheService,
              logger,
              cloudAuthAwsService,
              integration,
              prisma,
            )
          }
          //================== END IS UNTAG ==================
          else {
            // IS ALLOCATED TAG
            filterParam = await buildAllocatedFilter(
              prisma,
              orgId,
              operator,
              values,
              awsTagCache,
            )
          }

          break
        }
        case ScopeTypeEnum.ACCOUNT_TAG: {
          break
        }
        case ScopeTypeEnum.ACCOUNT: {
          const cloudId = await prisma.integration.findMany({
            where: {
              orgId,
              isDeleted: false,
              provider: CloudProvider.AWS,
              id: {
                in: values as number[],
              },
            },
            select: {
              cloudIdentity: true,
            },
          })
          const cloudIdValues = cloudId.map((item) => item.cloudIdentity)
          const key = Dimension.LINKED_ACCOUNT
          filterParam = createFilterParam(operator, key, cloudIdValues)
          break
        }

        case ScopeTypeEnum.REGION:
        case ScopeTypeEnum.AZ: {
          filterParam = createFilterParam(operator, type, values)

          break
        }

        default: {
          filterParam = undefined
          break
        }
      }
      if (filters.length > 0 && filterParam) {
        query = {
          And: [
            ...query.And,
            {
              ...filterParam,
            },
          ],
        }
      }
    }

    // DRL want separate AWS and AWS Marketplace
    if (orgId === Number(process.env.DRL_ORG_ID)) {
      query = {
        And: [
          ...query.And,
          {
            Dimensions: {
              Key: Dimension.BILLING_ENTITY,
              Values: ['AWS'],
            },
          },
        ],
      }
    }

    if (!isEmpty(excludeRecordTypeList)) {
      query = {
        And: [...query.And],
      }
    }

    if (filters.length > 0 && query.And.length === 0) {
      return {
        Not: { Dimensions: { Key: 'SERVICE', Values: ['Tax'] } },
      }
    }

    return query
  }

  export async function isAwsAndTagRule(
    entityRuleValues: ScopeFilterType[],
  ): Promise<boolean> {
    let onlyAWS = false
    // TODO: already handle for DRL
    // Rule: Provider = AWS and TagName
    if (entityRuleValues?.length >= 2) {
      const provider = entityRuleValues.find(
        (item) => item.type === ScopeTypeEnum.PROVIDER,
      )
      const tag = entityRuleValues.find(
        (item) => item.type === ScopeTypeEnum.TAG,
      )
      if (provider && tag) {
        if ((provider.values as string[]).includes(CloudProvider.AWS)) {
          onlyAWS = true
        }
      }
    }

    return onlyAWS
  }

  export async function listNotAliAccount(
    orgId: number,
    prisma: PrismaService,
    integrationIds: number[],
  ) {
    const integrations = await prisma.integration.findMany({
      where: {
        orgId,
        isDeleted: false,
        provider: {
          not: CloudProvider.ALC,
        },
        id: {
          in: integrationIds ? integrationIds : undefined,
        },
      },
    })

    return integrations
  }

  export async function listNotDataricksAccount(
    orgId: number,
    prisma: PrismaService,
    integrationIds: number[],
  ) {
    const integrations = await prisma.integration.findMany({
      where: {
        orgId,
        isDeleted: false,
        provider: {
          not: CloudProvider.DATABRICKS,
        },
        id: {
          in: integrationIds ? integrationIds : undefined,
        },
      },
      select: {
        id: true,
      },
    })

    return integrations
  }

  export async function listAliAccount(
    orgId: number,
    prisma: PrismaService,
    integrationIds?: number,
  ): Promise<Integration[]> {
    const integrations = await prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
        provider: CloudProvider.ALC,
        id: integrationIds
          ? {
              in: integrationIds,
            }
          : undefined,
      },
    })
    return integrations
  }

  export async function listProviderAccount(
    orgId: number,
    prisma: PrismaService,
    provider: CloudProvider,
    integrationIds?: number,
  ): Promise<any[]> {
    const integrations = await prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
        provider,
        id: integrationIds
          ? {
              in: integrationIds,
            }
          : undefined,
      },
      select: {
        id: true,
      },
    })
    return integrations
  }

  export async function onlyCallAli(
    orgId: number,
    prisma: PrismaService,
    entityRuleValues: ScopeFilterType[],
  ): Promise<boolean> {
    const onlyAli = false
    // TODO: already handle for Indosat
    // Rule: Provider = Ali + Account
    const provider = entityRuleValues.find(
      (item) => item.type === ScopeTypeEnum.PROVIDER,
    )
    const account = entityRuleValues.find(
      (item) => item.type === ScopeTypeEnum.ACCOUNT,
    )

    const aliIntegrations = await this.listAliAccount(
      orgId,
      prisma,
      account?.values as number[],
    )

    const notAliIntegrations = await this.listNotAliAccount(
      orgId,
      prisma,
      account?.values as number[],
    )

    if (entityRuleValues.length === 1) {
      if (
        provider?.values?.length === 1 &&
        provider?.values[0] === CloudProvider.ALC
      ) {
        return true
      }

      if (aliIntegrations?.length > 0 && notAliIntegrations.length === 0) {
        return true
      }
    }

    if (provider && account) {
      if (
        provider.values.length === 1 &&
        (provider.values as string[]).includes(CloudProvider.ALC)
      ) {
        if (aliIntegrations.length > 0 && notAliIntegrations.length === 0) {
          return true
        }
      }
    }

    return onlyAli
  }

  export async function onlyCallDatabricks(
    orgId: number,
    prisma: PrismaService,
    entityRuleValues: ScopeFilterType[],
  ): Promise<boolean> {
    const onlyDatabricks = false
    // Rule: Provider = Databrick + Account
    const provider = entityRuleValues.find(
      (item) => item.type === ScopeTypeEnum.PROVIDER,
    )
    const account = entityRuleValues.find(
      (item) => item.type === ScopeTypeEnum.ACCOUNT,
    )

    const databricksIntegrations = await this.listProviderAccount(
      orgId,
      prisma,
      CloudProvider.DATABRICKS,
      account?.values as number[],
    )
    // TODO: need to verify this logic, the func will return true if
    // 1. If only provider is Databricks
    // 2. All accounts are Databricks
    if (
      (provider?.values?.length === 1 &&
        (provider?.values as string[]).includes(CloudProvider.DATABRICKS)) ||
      databricksIntegrations.length === account?.values?.length
    ) {
      return true
    }

    return onlyDatabricks // false
  }

  export async function onlyCallOracle(
    orgId: number,
    prisma: PrismaService,
    entityRuleValues: ScopeFilterType[],
  ): Promise<boolean> {
    const onlyOracle = false
    // Rule: Provider = Oracle + Account
    const provider = entityRuleValues.find(
      (item) => item.type === ScopeTypeEnum.PROVIDER,
    )
    const account = entityRuleValues.find(
      (item) => item.type === ScopeTypeEnum.ACCOUNT,
    )

    const oracleIntegrations = await this.listProviderAccount(
      orgId,
      prisma,
      CloudProvider.ORACLE,
      account?.values as number[],
    )
    // TODO: need to verify this logic, the func will return true if
    // 1. If only provider is Oracle
    // 2. All accounts are Oracle
    if (
      (provider?.values?.length === 1 &&
        (provider?.values as string[]).includes(CloudProvider.ORACLE)) ||
      oracleIntegrations.length === account?.values?.length
    ) {
      return true
    }

    return onlyOracle // false
  }

  export async function buildUnallocatedCostWithoutTaxParamForAWS(
    orgId: number,
    prisma: PrismaService,
    redisCacheService: RedisCacheService,
    logger: Logger,
    cloudAuthAwsService: CloudAuthAwsService,
    integrationId?: number,
  ): Promise<Expression> {
    if (orgId === Number(process.env.DRL_ORG_ID)) {
      const filter: Expression = {
        And: [
          {
            Tags: {
              Key: 'Project',
              Values: [''], // '' = not have Project tag key
            },
          },
          {
            Not: {
              Dimensions: { Key: Dimension.SERVICE, Values: ['Tax'] },
            },
          },
          // marketplace AWS
          {
            Dimensions: {
              Key: Dimension.BILLING_ENTITY,
              Values: ['AWS'],
            },
          },
          // remove SAP accounts
          {
            Not: {
              Dimensions: {
                Key: Dimension.LINKED_ACCOUNT,
                Values: [
                  '051827904617',
                  '019372958764',
                  '770970968720',
                  '811922937786',
                ],
              },
            },
          },
        ],
      }
      return filter
    }

    const initialValue: Expression = {
      And: [{ Not: { Dimensions: { Key: 'SERVICE', Values: ['Tax'] } } }],
    }

    let query = initialValue

    // This is used for untagged case to exclude negative record type
    let excludeRecordTypeList = undefined

    const cacheKey = `${CACHE_TAGS_AWS}-${orgId}-${integrationId}`

    const awsTagCache = await redisCacheService.get(cacheKey)

    let allocatedTags = []

    excludeRecordTypeList = await getExcludeAWSRecordTypeListByOrg(
      orgId,
      prisma,
      logger,
      redisCacheService,
      cloudAuthAwsService,
    )

    const allocatedTagQuery = Prisma.sql`
      SELECT DISTINCT (pfr."values" )
      FROM platform_iam."ProductFilterRule" pfr
      LEFT JOIN platform_iam."ProductFilterScope" pfs
      ON pfr."productFilterScopeId" = pfs.id
      LEFT JOIN platform_iam."Product" p
      ON p.id = pfs."productId"
      WHERE p."organizationId" = ${orgId}
      AND p."isDeleted" = FALSE
      AND pfr."type"::TEXT = ${ScopeTypeEnum.TAG}
      AND pfr."operator"::TEXT = ${ScopeOperatorEnum.IS}
    `
    const allocatedTagsResults: {
      values: number[]
    }[] = await prisma.connectSlaveDB().$queryRaw(allocatedTagQuery)

    allocatedTagsResults.forEach((item) => {
      item.values = item.values.filter((value) => value !== -1)
      allocatedTags.push(...item.values)
    })

    // remove duplicate value
    allocatedTags = allocatedTags.filter(
      (value, index, self) => self.indexOf(value) === index,
    )

    const tagKeyValue = await prisma.tag.findMany({
      select: {
        key: true,
        value: true,
      },
      where: {
        orgId,
        isDeleted: false,
        id: {
          in: allocatedTags as number[],
        },
      },
    })

    if (tagKeyValue.length === 0) {
      return {
        Not: { Dimensions: { Key: 'SERVICE', Values: ['Tax'] } },
      }
    }

    // Group values by keys
    const groupedTagByKey = tagKeyValue.reduce((acc, { key, value }) => {
      acc[key] = acc[key] || []
      acc[key].push(value)
      return acc
    }, {})
    const awsUnAllocatedTags = {}

    if (awsTagCache) {
      const commonKeys = Object.keys(groupedTagByKey).filter((key) => {
        return Object.keys(awsTagCache).includes(key)
      })

      // get union tag key from AWS
      commonKeys.forEach((key) => {
        const groupedTagByKeyValues = groupedTagByKey[key]

        const awsTagCacheValues = awsTagCache[key]

        const matchingValues = groupedTagByKeyValues.filter((value) =>
          awsTagCacheValues.includes(value),
        )
        if (matchingValues.length > 0) {
          awsUnAllocatedTags[key] = matchingValues
        }
      })
    }

    let transformTag: any

    if (isEmpty(awsUnAllocatedTags)) {
      transformTag = undefined
    } else {
      if (Object.keys(awsUnAllocatedTags).length > 1) {
        transformTag = {
          And: Object.entries(awsUnAllocatedTags).map(([key, values]) => ({
            Not: {
              Tags: {
                Key: key,
                Values: values,
              },
            },
          })),
        }
      } else {
        transformTag = Object.entries(awsUnAllocatedTags).map(
          ([key, values]) => ({
            Not: {
              Tags: {
                Key: key,
                Values: values,
              },
            },
          }),
        )[0]
      }
    }

    if (!isEmpty(excludeRecordTypeList)) {
      query = {
        And: [
          ...query.And,
          {
            Not: {
              Dimensions: {
                Key: 'RECORD_TYPE',
                Values: excludeRecordTypeList,
              },
            },
          },
        ],
      }
    }

    if (transformTag) {
      query = {
        And: [
          ...query.And,
          {
            ...transformTag,
          },
        ],
      }
    }

    return query
  }

  export async function buildCostAndUsageFilterByRules(
    provider: CloudProvider,
    filterRules: Array<any> | null,
    prisma: PrismaService,
  ): Promise<string> {
    let query = 'TRUE'
    for (const rule of filterRules) {
      const { type, operator, values } = rule
      if (type === ScopeTypeEnum.PROVIDER) {
        // We skip the provider here as we already checked it before calling this function
        // The query here is call in the table of provider
        continue
      }
      // We extract the rule then base on the mapping we fill find the column name corresponding to the rule
      const column =
        COST_AND_USAGE_CONDITION_COLUMN_MAPPING[provider] &&
        COST_AND_USAGE_CONDITION_COLUMN_MAPPING[provider][type]

      if (!column) {
        // If the column is not found, we log a warning and skip the rule
        // Need to add the column mapping for the new rule type
        Logger.warn(
          `Column not found for rule type: ${type}, provider: ${provider}`,
        )
        continue
      }

      // If the rule is a tag, we need to get the tag key and value from the database
      // and build the query based on the tag key and value
      if (type == ScopeTypeEnum.TAG) {
        // TODO: need to add ord, provider in the query
        const tags = await prisma.tag.findMany({
          where: {
            id: {
              in: values,
            },
          },
          select: {
            key: true,
            value: true,
          },
        })
        if (operator === ScopeOperatorEnum.IS) {
          const tagQuery = tags.map((tag) => {
            return `${column} ->> '${tag.key}' = '${tag.value}'`
          })
          query += ` AND (${tagQuery.join(' OR ')})`
        } else {
          // Case IS NOT
          const tagQuery = tags.map((tag) => {
            return `${column} ->> '${tag.key}' != '${tag.value}'`
          })
          query += ` AND (${tagQuery.join(' AND ')})`
        }
      } else {
        query += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
          column,
          operator,
          values,
          ProductUtils.isIntensitiveColumn(
            provider,
            COST_AND_USAGE_CONDITION_COLUMN_MAPPING[provider][type],
          ),
          [
            ScopeTypeEnum.ACCOUNT,
            ScopeTypeEnum.BILLING_ACCOUNT,
            ScopeTypeEnum.INTEGRATION_ID,
          ].includes(type)
            ? true
            : false,
        )}`
      }
    }
    return query
  }

  export function buildSpecificProviderRawCostCondition(
    provider: CloudProvider,
  ): string {
    switch (provider) {
      case CloudProvider.AWS:
        return `AND "bill_billing_entity" = 'AWS' AND "line_item_line_item_type" != 'Tax'`
      case CloudProvider.GCP:
        return `AND "costType" != 'tax'`
      default:
        return ''
    }
  }

  export function isIntensitiveColumn(
    provider: CloudProvider,
    column: string,
  ): boolean {
    return COST_AND_USAGE_CONDITION_COLUMN_INSENSITIVE[provider]?.includes(
      column,
    )
  }
  export function getPeriodFilter(
    provider: CloudProvider,
    period: DateRange,
  ): string {
    if (provider === CloudProvider.AWS) {
      const convertPeriodFrom = moment.utc(period?.from).subtract(1, 'month')

      return `
      line_item_usage_start_date between '${moment
        .utc(convertPeriodFrom)
        .format(DATE_FORMAT.FULL_PG)}' and '${moment
        .utc(period?.to)
        .format(DATE_FORMAT.FULL_PG)}'
			and bill_billing_period_start_date between '${moment
        .utc(period?.from)
        .startOf('month')
        .format(DATE_FORMAT.FULL_PG)}' and '${moment
        .utc(period?.to)
        .format(DATE_FORMAT.FULL_PG)}'
      `
    } else {
      return `"${
        COST_AND_USAGE_CONDITION_COLUMN_MAPPING[provider][ScopeTypeEnum.DATE]
      }" >= '${moment.utc(period?.from).format(DATE_FORMAT.FULL_PG)}' AND "${
        COST_AND_USAGE_CONDITION_COLUMN_MAPPING[provider][ScopeTypeEnum.DATE]
      }" <= '${moment.utc(period?.to).format(DATE_FORMAT.FULL_PG)}'`
    }
  }

  export function getProvider(
    filterRules: Array<ScopeFilterType> | null,
  ): CloudProvider[] {
    // return CloudProvider.AWS
    // get provider from perspective's filterRules
    // TODO: Get directly from Perspective in the future
    const provider = filterRules.find(
      (item) => item.type === ScopeTypeEnum.PROVIDER,
    )
    const values = provider?.values as CloudProvider[]
    switch (provider?.operator) {
      case ScopeOperatorEnum.IS: {
        return values
      }
      case ScopeOperatorEnum.IS_NOT: {
        return Array.from(
          new Set(
            Object.values(CloudProvider).filter(
              (value) => !values.includes(value as CloudProvider),
            ),
          ),
        )
      }
      default: {
        return []
      }
    }
  }

  export function getProviderFromFilter(
    lineItemFilter: LineItemFilter | null,
  ): CloudProvider[] {
    const provider = lineItemFilter?.providers
    if (provider) {
      return provider as CloudProvider[]
    }
    return []
  }

  export async function getProductFilterRules(
    orgId: number,
    perspectiveId: number,
    prismaService: PrismaService,
  ): Promise<Array<any> | null> {
    if (!perspectiveId) {
      return []
    }

    const rulesQuery = Prisma.sql`
      SELECT
        pfr."type" AS "type",
        pfr."operator",
        pfr."values" AS "values"
      FROM
        platform_iam."Product" p
      LEFT JOIN platform_iam."ProductFilterScope" pfs
      ON
        pfs."productId" = p.id
      LEFT JOIN platform_iam."ProductFilterRule" pfr
      ON
        pfs.id = pfr."productFilterScopeId"
      LEFT JOIN platform_iam."Organization" o
        ON
        o.id = p."organizationId"
      WHERE
        p."organizationId" = ${orgId}
        AND p.id = ${perspectiveId}
        AND p."isDeleted" = FALSE
        AND o."isDeleted" = FALSE
    `

    const perspectiveFilterRules = (await prismaService
      .connectSlaveDB()
      .$queryRaw(rulesQuery)
      .catch((e) => {
        throw e
      })) as ScopeFilterType[]
    const isNullable = perspectiveFilterRules.find(
      (item) => item?.type === null,
    )
    if (isNullable) {
      return null
    }
    return perspectiveFilterRules
  }

  export async function isActiveOrg(
    orgId: number,
    prismaService: PrismaService,
  ): Promise<boolean> {
    const query = Prisma.sql`
    SELECT o."id"
    FROM
      platform_iam."Organization" o
    WHERE
      o."isDeleted" = FALSE
      AND o."id" = ${orgId}
  `

    const perspectiveFilterRules = await prismaService
      .connectSlaveDB()
      .$queryRaw<Array<{ id: number }>>(query)
      .catch((e) => {
        throw e
      })
    return perspectiveFilterRules.length > 0
  }
}

export default ProductUtils
