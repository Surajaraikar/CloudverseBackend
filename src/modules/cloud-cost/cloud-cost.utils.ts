import { ErrorMessage } from '@common/constants/error-message.constant'
import { ProductTypeEnum } from '@common/enums/product-type.enum'
import { PrismaService } from '../prisma/prisma.service'
import { Command, MetadataBearer } from '@smithy/types'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import {
  CloudProvider,
  CurrencyUnit,
  IntegrationStatus,
  IntegrationType,
  Prisma,
  ReportGranularityType,
} from '@prisma/client'
import { AssetCostCardViewByIntegration } from './entities/asset-cost-card-view-by-integration.entity'
import {
  CostExplorerClient,
  Dimension,
  Expression,
  GetCostAndUsageCommand,
  GetCostAndUsageCommandInput,
  GetCostAndUsageCommandOutput,
  GetCostAndUsageRequest,
  GetCostAndUsageWithResourcesCommand,
  GetCostAndUsageWithResourcesCommandInput,
  Granularity,
  Group,
  GroupDefinition,
  GroupDefinitionType,
  Metric,
  ResultByTime,
} from '@aws-sdk/client-cost-explorer'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import DateUtil from '@utils/date.util'
import { DateRange } from '@common/entities/date-range.entity'
import { AwsUtils } from '@utils'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import moment from 'moment'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import {
  IntegrationsBelongPerspectiveOrTenant,
  ResourceIdService,
} from './entities/cloud-cost.utils.dto'
import isEmpty from 'lodash/isEmpty'
import get from 'lodash/get'
import { ScopeFilterType } from '@common/types/scope-filter'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { CostAnalyticByIntegration } from './entities/cost-analytic-by-integration.entity'
import { AnalyticAssetListByAccount } from './entities/paginated-analytic-asset-list-by-account.entity'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { COMPARISON_UNIT, AWS_SEARCH_STRING } from '@common/enums/utils.enum'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { Definition } from '@common/enums/aws-enum'
import { IntegrationCostDto } from './cost-billing/dto/integration-cost.dto'
import { DataTypeCostServiceEnum } from '@common/enums/data-type-cost-service.enum'
import { CostSummaryByIntegrationType } from './entities/cost-summary-by-integration.entity'
import { AssetCostCardViewByPerspective } from './entities/assets-cost-card--view-by-perpspective.entity'
import { Frequency } from '@common/enums/frequency.enum'
import _ from 'lodash'
import IntegrationUtils from '@utils/integration.utils'

const S3_SERVICE = 'Amazon Simple Storage Service'

@Injectable()
export class CloudCostUtils {
  private logger = new Logger(CloudCostUtils.name)
  constructor(
    protected readonly prisma: PrismaService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  getComparisonPeriod(period: DateRange) {
    const current = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).add(1, 'days').toDate(),
    }
    const prev = DateUtil.getPrevDateRange(
      current,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )

    return {
      current,
      prev,
    }
  }

  aggregateAssetsCostCardViewByProvider(
    list: AssetCostCardViewByIntegration[],
  ) {
    if (!list.length) {
      return []
    }
    const aggregatedData = {}
    list.forEach((item) => {
      const key = `${item.provider}_${item.category}`
      if (!aggregatedData[key]) {
        aggregatedData[key] = {
          provider: item.provider,
          category: item.category,
          currentCost: item.currentCost,
          prevCost: item.prevCost,
          name: item.name,
          currencyUnit: item.currencyUnit,
          clickable: item.clickable,
          definition: item.definition,
          details: item?.details?.reduce((acc, detail) => {
            const existingDetail = acc?.find((d) => d.name === detail.name)
            if (existingDetail) {
              existingDetail.count += detail.count
            } else {
              acc.push({ ...detail })
            }
            return acc
          }, []),
        }
      } else {
        aggregatedData[key].currentCost += item.currentCost
        aggregatedData[key].prevCost += item.prevCost
        item.details.forEach((detail) => {
          const existingDetail = aggregatedData[key]?.details?.find(
            (d) => d.name === detail.name,
          )
          if (existingDetail) {
            existingDetail.count += detail.count
          } else {
            aggregatedData[key].details.push({ ...detail })
          }
        })
      }
    })
    return Object.values(aggregatedData) as AssetCostCardViewByIntegration[]
  }

  async groupFilterAwsServices(
    filters: ScopeFilterType[],
    orgId: number,
    shouldNotJoinWithTagMapping = false,
    filterCloudIds?: string[],
  ): Promise<Expression> {
    const initialValue =
      filters.length > 0
        ? {
            And: [],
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

    for (const filter of filters) {
      const { type, operator, values } = filter
      let filterParam: any
      switch (type) {
        case ScopeTypeEnum.PROVIDER: {
          const isAws = (values as CloudProvider[]).some(
            (item) => item === CloudProvider.AWS,
          )
          if (!isAws || filters.length > 1) {
            break
          }

          const listIntegrations = await this.prisma.integration.findMany({
            where: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              provider: CloudProvider.AWS,
              status: IntegrationStatus.ACTIVE,
              isDeleted: false,
              ...(filterCloudIds?.length && {
                cloudIdentity: {
                  in: filterCloudIds,
                },
              }),
            },
          })

          const isExistedMaster = Boolean(
            this.getMasterIntegration(listIntegrations),
          )

          if (!listIntegrations.length || isExistedMaster) {
            const integrations = await this.prisma.integration.findMany({
              where: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
                status: IntegrationStatus.ACTIVE,
                provider: CloudProvider.AWS,
              },
            })

            filterParam = createFilterParam(
              operator,
              Dimension.LINKED_ACCOUNT,
              integrations.map((item) => item.cloudIdentity?.toString()),
            )

            break
          }

          const cloudIdentities = listIntegrations.map((item) =>
            item.cloudIdentity.toString(),
          )

          filterParam = createFilterParam(
            operator,
            Dimension.LINKED_ACCOUNT,
            cloudIdentities,
          )

          break
        }

        // TODO: This will not match to the AWS console because we using OR condition, the console use AND condition
        case ScopeTypeEnum.TAG: {
          const tagKeyValue = await this.prisma.tag.findMany({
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
              // Bùa của Thành Lùi
              ...(!shouldNotJoinWithTagMapping && {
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
              }),
            },
          })

          if (tagKeyValue.length === 0) {
            filterParam = undefined
            break
          }

          // Group values by keys
          const groupedTagByKey = tagKeyValue.reduce((acc, { key, value }) => {
            acc[key] = acc[key] || []
            acc[key].push(value)
            return acc
          }, {})

          let transformTag: any
          if (Object.keys(groupedTagByKey).length > 1) {
            transformTag =
              operator === ScopeOperatorEnum.IS
                ? {
                    Or: Object.entries(groupedTagByKey).map(
                      ([key, values]) => ({
                        Tags: {
                          Key: key,
                          Values: values,
                        },
                      }),
                    ),
                  }
                : {
                    Or: Object.entries(groupedTagByKey).map(
                      ([key, values]) => ({
                        Not: {
                          Tags: {
                            Key: key,
                            Values: values,
                          },
                        },
                      }),
                    ),
                  }
          } else {
            transformTag =
              operator === ScopeOperatorEnum.IS
                ? Object.entries(groupedTagByKey).map(([key, values]) => ({
                    Tags: {
                      Key: key,
                      Values: values,
                    },
                  }))[0]
                : Object.entries(groupedTagByKey).map(([key, values]) => ({
                    Not: {
                      Tags: {
                        Key: key,
                        Values: values,
                      },
                    },
                  }))[0]
          }

          filterParam = transformTag
          break
        }

        case ScopeTypeEnum.ACCOUNT: {
          const listIntegrations = await this.prisma.integration.findMany({
            where: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              id: {
                in: values as number[],
              },
              provider: CloudProvider.AWS,
              status: IntegrationStatus.ACTIVE,
              isDeleted: false,
            },
          })
          const isExistedMaster = this.getMasterIntegration(listIntegrations)

          if (!listIntegrations.length || isExistedMaster) {
            break
          }
          const cloudIdentities = listIntegrations.map((item) =>
            item.cloudIdentity.toString(),
          )
          filterParam = createFilterParam(
            operator,
            Dimension.LINKED_ACCOUNT,
            cloudIdentities,
          )
          break
        }

        case ScopeTypeEnum.ACCOUNT_TAG: {
          const accountTagResult = await this.prisma.accountTagMapping.findMany(
            {
              select: {
                integrationId: true,
              },
              where: {
                tagId: {
                  in: filter.values as number[],
                },
              },
            },
          )
          const integrationIds = accountTagResult
            .map((tag) => tag.integrationId)
            .filter((value, index, self) => self.indexOf(value) === index)

          const listIntegrations = await this.prisma.integration.findMany({
            where: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              id: {
                in: integrationIds as number[],
              },
              provider: CloudProvider.AWS,
              status: IntegrationStatus.ACTIVE,
              isDeleted: false,
            },
          })
          const isExistedMaster = this.getMasterIntegration(listIntegrations)

          if (!listIntegrations.length || isExistedMaster) {
            break
          }
          const cloudIdentities = listIntegrations.map((item) =>
            item.cloudIdentity.toString(),
          )
          filterParam = createFilterParam(
            operator,
            Dimension.LINKED_ACCOUNT,
            cloudIdentities,
          )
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

    return query
  }

  async validToShowCategoriesAwsNoAssets(
    orgId: number,
    perspectiveId: number,
    integrationId?: number,
    isCommonService?: boolean,
  ) {
    if (!perspectiveId) {
      return true
    }
    if (integrationId) {
      const integration = await this.prisma.integration.findFirst({
        where: {
          id: integrationId,
          isDeleted: false,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        },
      })

      if (integration?.provider !== CloudProvider.AWS) {
        return false
      }
    }
    const perspectiveQuery = isCommonService
      ? Prisma.sql`
      SELECT
        cs.type
      FROM
        platform_iam."CommonService" cs
      WHERE
        cs."organizationId" = ${orgId} AND
        cs.id = ${perspectiveId} AND
        cs."isDeleted" = FALSE
      `
      : Prisma.sql`
      SELECT
        p.type
      FROM
        platform_iam."Product" p
      WHERE
        p."organizationId" = ${orgId} AND
        p.id = ${perspectiveId} AND
        p."isDeleted" = FALSE
      `
    const perspective = await this.prisma
      .connectSlaveDB()
      .$queryRaw(perspectiveQuery)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
    if (perspective?.[0]?.type === ProductTypeEnum.MANUAL) {
      return false
    }

    const perspectiveRules = await this.getPerspectiveFilterRules(
      orgId,
      perspectiveId,
      isCommonService,
    )
    // handle case when perpsective create by provider not includes AWS
    const isHavingAwsProvider = (
      perspectiveRules.find((item) => item.type === ScopeTypeEnum.PROVIDER)
        ?.values as string[]
    )?.includes(CloudProvider.AWS)
    return (
      isHavingAwsProvider &&
      !perspectiveRules.find((item) => item.type === ScopeTypeEnum.ASSET)?.type
    )
  }

  async getIntegrationsBelongPerspectiveOrTenant(
    orgId: number,
    perspectiveId: number,
    integrationIds?: number[],
    isCommonService?: boolean,
  ): Promise<IntegrationsBelongPerspectiveOrTenant[]> {
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = isCommonService
      ? Prisma.sql`
      SELECT
        i.id,
        i.provider,
        i.name,
        i."cloudIdentity"
      FROM
        cloud_provider_driver.integration i
      ${orgQuery.join}
      LEFT JOIN
        cloud_provider_driver.job_info ji
      ON
        i.id = ji."integrationId"
      LEFT JOIN
        cloud_provider_driver.resource_data rd
      ON
        ji.id = rd."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.resource_type rt
        ON ji."resourceTypeId" = rt.id
      LEFT JOIN
        cloud_provider_driver.common_service_mapping csm
      ON
        csm."resourceDataId" = rd.id
      LEFT JOIN
        platform_iam."CommonService"
      ON
        platform_iam."CommonService".id = csm."commonServiceId"
      WHERE
        ${orgQuery.where}
        AND i.status = 'ACTIVE'
        AND ji."isDeleted" = FALSE
        AND rd."isDeleted" = FALSE
        AND csm."commonServiceId"= ${perspectiveId}
      GROUP BY
        i.id, i.provider, i.name, i."cloudIdentity"
    `
      : Prisma.sql`
      SELECT
        i.id,
        i.provider,
        i.name,
        i."cloudIdentity"
      FROM
        cloud_provider_driver.integration i
      ${orgQuery.join}
      LEFT JOIN
        cloud_provider_driver.job_info ji
      ON
        i.id = ji."integrationId"
      ${
        perspectiveId
          ? Prisma.sql`
            LEFT JOIN
              cloud_provider_driver.resource_data rd
            ON
              ji.id = rd."jobInfoId"
            LEFT JOIN
              cloud_provider_driver.resource_type rt
              ON ji."resourceTypeId" = rt.id
            LEFT JOIN
              cloud_provider_driver.product_mapping pm
            ON
              pm."resourceDataId" = rd.id
            LEFT JOIN
              platform_iam."Product"
            ON
              platform_iam."Product".id = pm."productId"
          `
          : Prisma.empty
      }

      WHERE
        ${orgQuery.where}
        AND i.status = 'ACTIVE'
        AND ji."isDeleted" = FALSE
        AND i."isDeleted" = FALSE
        ${
          perspectiveId
            ? Prisma.sql`
            AND rd."isDeleted" = FALSE
            AND pm."productId" = ${perspectiveId}
            AND platform_iam."Product"."isDeleted" = FALSE
            `
            : Prisma.empty
        }
        ${
          integrationIds?.length
            ? Prisma.sql`AND i.id IN (${Prisma.join(integrationIds)})`
            : Prisma.empty
        }
      GROUP BY
        i.id, i.provider, i.name, i."cloudIdentity"
    `
    const integrations = await this.prisma
      .connectSlaveDB()
      .$queryRaw<IntegrationsBelongPerspectiveOrTenant[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return integrations
  }

  async getListIntegrations(
    orgId: number,
    hasParent = true,
    hasStatusFilter = true,
  ) {
    const listIntegrations: Integration[] =
      await this.prisma.integration.findMany({
        where: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          provider: CloudProvider.AWS,
          ...(hasStatusFilter && { status: IntegrationStatus.ACTIVE }),
          ...(!hasParent && { parentId: null }),
        },
      })
    return listIntegrations || []
  }

  // Get all master account and member account with parentId is null
  // And filter with integrationIds pass from FE
  async getListIntegrationsWithChildren(
    orgId: number,
    hasParent = true,
    provider: string,
    integrationIds?: number[],
  ) {
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const sql = Prisma.sql`
    SELECT i.*, (
      SELECT json_agg(
        json_build_object(
          'id', i1."id",
          'name', i1."name",
          'cloudIdentity', i1."cloudIdentity",
          'provider', i1."provider",
          'integrationType', i1."integrationType"
        )
      )
      FROM cloud_provider_driver.integration i1
      WHERE i1."parentId" = i."id"
      AND i1."isDeleted" = FALSE
      AND i1."status" = 'ACTIVE'
      AND i1."orgId" = ${orgId}
    ) AS children
    FROM cloud_provider_driver.integration i
    ${orgQuery.join}
    WHERE ${orgQuery.where}
      AND i."isDeleted" = FALSE
      AND i."provider"::TEXT = ${provider}
      AND i."status" = 'ACTIVE'
      ${!hasParent ? Prisma.sql`AND i."parentId" IS NULL` : Prisma.empty}
    `

    const listIntegrations = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Integration[]>(sql)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return listIntegrations || []
  }

  async getDataCostWithComparisonPeriod(
    integration: Integration,
    costCommand: Command<
      object,
      object,
      MetadataBearer,
      MetadataBearer,
      object
    >,
    prevCostCommand?: Command<
      object,
      object,
      MetadataBearer,
      MetadataBearer,
      object
    >,
  ) {
    // TODO: check credentials expired and create new
    const credentials = await this.cloudAuthAwsService.getAwsCredentials(
      integration,
    )

    const client = new CostExplorerClient({
      region: AwsRegionsEnum.SINGAPORE,
      credentials,
    })

    const request = [client.send(costCommand)]

    if (prevCostCommand) {
      request.push(client.send(prevCostCommand))
    }

    const response = await Promise.all(request)

    const dataWithCurrentPeriod = get(response?.[0], 'ResultsByTime', [])
    const dataWithPrevPeriod = get(response?.[1], 'ResultsByTime', [])

    return {
      dataWithCurrentPeriod,
      dataWithPrevPeriod,
    }
  }

  createCostCommand(
    isCostAndUsageCommand: boolean,
    params: any,
    nextToken?: string,
  ) {
    return isCostAndUsageCommand
      ? new GetCostAndUsageCommand({
          ...(params as GetCostAndUsageCommandInput),
          NextPageToken: nextToken,
        })
      : new GetCostAndUsageWithResourcesCommand({
          ...(params as GetCostAndUsageWithResourcesCommandInput),
          NextPageToken: nextToken,
        })
  }

  async getDataCostPeriod(
    orgId: number,
    perspectiveId: number,
    integration: Integration,
    params:
      | GetCostAndUsageCommandInput
      | GetCostAndUsageWithResourcesCommandInput,
    period: DateRange,
    granularity: ReportGranularityType,
    by: Dimension = Dimension.LINKED_ACCOUNT,
    isCostAndUsageCommand = true,
  ): Promise<IntegrationCostDto[]> {
    this.logger.log({
      name: 'getDataCostPeriod',
      params,
      integration,
      period,
      granularity,
      by,
      isCostAndUsageCommand,
    })

    const credentials = await this.cloudAuthAwsService.getAwsCredentials(
      integration,
    )

    const client = new CostExplorerClient({
      region: AwsRegionsEnum.SINGAPORE,
      credentials,
    })

    let rawData = []
    let resp: GetCostAndUsageCommandOutput

    do {
      resp = await client.send(
        this.createCostCommand(
          isCostAndUsageCommand,
          params,
          resp?.NextPageToken,
        ) as any,
      )

      if (resp.$metadata?.httpStatusCode !== 200) {
        break
      }

      rawData = [...rawData, ...resp.ResultsByTime]
    } while (resp.NextPageToken)

    const results = new Map<string, IntegrationCostDto>()

    const cloudIdentityMap = new Map<string, { id: number; name: string }>()

    if (by === Dimension.LINKED_ACCOUNT) {
      const integrationCloudIds = params.Filter?.And?.filter(
        (filter) => filter.Dimensions?.Key === Dimension.LINKED_ACCOUNT,
      ).flatMap((filter) => filter.Dimensions?.Values)

      const integrations = await this.prisma.integration.findMany({
        where: {
          cloudIdentity: {
            in: integrationCloudIds,
          },
          status: 'ACTIVE',
          isDeleted: false,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        },
        select: {
          id: true,
          name: true,
          cloudIdentity: true,
        },
      })

      integrations.forEach((integration) => {
        const { id, name } = integration
        cloudIdentityMap.set(integration.cloudIdentity, { name, id })
      })
    }

    rawData.forEach((rec) => {
      const startDate = moment.utc(rec.TimePeriod?.Start).toDate()

      const startOfWeek = moment
        .utc(rec.TimePeriod?.Start)
        .startOf('week')
        .toDate()

      const dateKey =
        granularity === ReportGranularityType.WEEKLY ? startOfWeek : startDate

      const groups = rec.Groups

      for (const group of groups) {
        const keyId = group.Keys[0]
        const id = cloudIdentityMap.get(keyId)?.id || 0
        const name = cloudIdentityMap.get(keyId)?.name || keyId
        const key = `${keyId}-${dateKey.toISOString()}`

        const cost = group.Metrics?.NetUnblendedCost?.Amount
        const currentGranularity = dateKey > period.from ? dateKey : period.from

        if (results.has(key)) {
          const oldRec = results.get(key)

          results.set(key, {
            granularity: currentGranularity,
            id,
            name,
            sum: oldRec.sum + AwsUtils.convertSmallNumber(cost),
            perspectiveId,
          })

          continue
        }

        results.set(key, {
          granularity: currentGranularity,
          id,
          name,
          sum: AwsUtils.convertSmallNumber(cost),
          perspectiveId,
        })
      }
    })

    const finalResults = Array.from(results.values())

    return finalResults
  }

  async getPerspectiveFilterRules(
    orgId: number,
    perspectiveId: number,
    isCommonService?: boolean,
  ): Promise<Array<any> | null> {
    if (!perspectiveId) {
      return []
    }

    const rulesQuery = isCommonService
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
        LEFT JOIN platform_iam."Organization" o
          ON
          o.id = cs."organizationId"
        WHERE
          cs."organizationId" = ${orgId}
          AND cs.id = ${perspectiveId}
          AND cs."isDeleted" = FALSE
          AND o."isDeleted" = FALSE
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
          LEFT JOIN platform_iam."Organization" o
            ON
            o.id = p."organizationId"
          WHERE
            p."organizationId" = ${orgId}
            AND p.id = ${perspectiveId}
            AND p."isDeleted" = FALSE
            AND o."isDeleted" = FALSE
        `

    const perspectiveFilterRules = (await this.prisma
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

  async shouldGetDataAwsFromDb(
    orgId: number,
    perspectiveId: number,
    perspectiveFilterRules: ScopeFilterType[],
    isCommonService?: boolean,
  ): Promise<boolean> {
    if (!perspectiveId) {
      return false
    }

    if (!perspectiveFilterRules || !perspectiveFilterRules.length) {
      return true
    }

    const perspectiveTypeQuery = isCommonService
      ? Prisma.sql`
      SELECT
        cs.type
      FROM
        platform_iam."CommonService" cs
      WHERE
        cs."organizationId" = ${orgId} AND
        cs.id = ${perspectiveId} AND
        cs."isDeleted" = FALSE
      `
      : Prisma.sql`
      SELECT
        p.type
      FROM
        platform_iam."Product" p
      WHERE
        p."organizationId" = ${orgId} AND
        p.id = ${perspectiveId} AND
        p."isDeleted" = FALSE
    `
    const perspectiveType = await this.prisma
      .$queryRaw(perspectiveTypeQuery)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
    if (perspectiveType?.[0]?.type === ProductTypeEnum.MANUAL) {
      return true
    }

    const listRules = perspectiveFilterRules.map((rule) => rule.type).toString()
    if (perspectiveFilterRules.length === 1) {
      const rule = perspectiveFilterRules[0]
      const isAccount = rule.type === ScopeTypeEnum.ACCOUNT
      const isProvider = rule.type === ScopeTypeEnum.PROVIDER
      const valuesCondition = rule.values

      if (isProvider) {
        if ((valuesCondition as CloudProvider[]).includes(CloudProvider.AWS)) {
          return false
        }
        return true
      }

      if (isAccount) {
        const listIntegrations = await this.prisma.integration
          .findMany({
            where: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
              status: IntegrationStatus.ACTIVE,
              id: {
                in: valuesCondition as number[],
              },
              provider: CloudProvider.AWS,
            },
          })
          .catch((e) => {
            throw e
          })
        return !listIntegrations?.length
      }
    }

    if (await this.isIncludeNonAwsIntegration(perspectiveFilterRules, orgId)) {
      return true
    }
    return [
      ScopeTypeEnum.DEPARTMENT,
      ScopeTypeEnum.REGION,
      ScopeTypeEnum.CATEGORY,
      ScopeTypeEnum.ASSET,
      ScopeTypeEnum.RESOURCE_GROUP,
    ].some((type) => listRules.includes(type))
  }

  // Check if the rule has at least one integration that is not AWS
  async isIncludeNonAwsIntegration(
    perspectiveFilterRules: ScopeFilterType[],
    orgId: number,
  ): Promise<boolean> {
    // TODO: This is workaround for the case of INDOSAT
    // SO we only check the case that include PROVIDER and INTEGRATION
    const providerRules = (perspectiveFilterRules.find(
      (rule) => rule.type === ScopeTypeEnum.PROVIDER,
    )?.values || []) as CloudProvider[]
    const integrationRules = (perspectiveFilterRules.find(
      (rule) => rule.type === ScopeTypeEnum.ACCOUNT,
    )?.values || []) as number[]
    const integrationNonAWS = await this.prisma.integration.count({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        id: {
          in: integrationRules,
        },
        provider: {
          not: CloudProvider.AWS,
        },
      },
    })

    return !providerRules.includes(CloudProvider.AWS) || integrationNonAWS > 0
  }

  async getCostListAwsServices(
    orgId: number,
    period: DateRange,
    perspectiveFilterRules: ScopeFilterType[],
    uniqueAwsIntegrations?: Integration[],
    integrationIdsFilter?: number[],
  ): Promise<{
    costServices: AssetCostCardViewByIntegration[]
    filterAws?: any
  }> {
    let resultsCost = []
    let listIntegrationsFilter: Integration[] = []
    let credentialsIntegrations: Integration[] = [
      ...(uniqueAwsIntegrations || []),
    ]

    if (integrationIdsFilter?.length) {
      listIntegrationsFilter = await this.prisma.integration.findMany({
        where: {
          id: {
            in: integrationIdsFilter,
          },
          status: IntegrationStatus.ACTIVE,
          isDeleted: false,
          provider: CloudProvider.AWS,
        },
      })
      if (!listIntegrationsFilter.length) {
        return
      }
    }

    if (!credentialsIntegrations.length) {
      const listIntegrations = await this.getListIntegrations(orgId)

      credentialsIntegrations =
        this.getIntegrationsHaveCredential(listIntegrations)
    }

    const filterCloudIds = uniqueAwsIntegrations.map((x) =>
      x?.cloudIdentity?.toString(),
    )

    let filterAws: any

    const { current: dateRange, prev: prevDateRange } =
      this.getComparisonPeriod(period)

    if (perspectiveFilterRules.length) {
      const serviceRule = perspectiveFilterRules.find(
        (item) => item.type === ScopeTypeEnum.SERVICES,
      )
      if (serviceRule && !isEmpty(serviceRule)) {
        filterAws = {
          Dimensions: { Key: serviceRule.type, Values: serviceRule.values },
        }
      } else {
        filterAws = await this.groupFilterAwsServices(
          perspectiveFilterRules,
          orgId,
          true,
          filterCloudIds,
        )

        if (filterAws?.And?.length === 0) {
          filterAws = undefined
        } else {
          filterAws = filterAws.And
        }
      }
    }

    if (!filterAws || isEmpty(filterAws)) {
      if (listIntegrationsFilter?.length) {
        const cloudIds = listIntegrationsFilter.map((integration) =>
          integration?.cloudIdentity?.toString(),
        )
        filterAws = [
          {
            Dimensions: {
              Key: Dimension.LINKED_ACCOUNT,
              Values: cloudIds,
            },
          },
        ]
      } else {
        const isExistedMaster = this.getMasterIntegration(
          credentialsIntegrations,
        )
        if (!isExistedMaster) {
          filterAws = [
            {
              Dimensions: {
                Key: Dimension.LINKED_ACCOUNT,
                Values: filterCloudIds,
              },
            },
          ]
        }
      }
    }

    const costCommand = new GetCostAndUsageCommand(
      this.buildParamsGetCost<GetCostAndUsageCommandInput>(
        dateRange,
        filterAws,
        ReportGranularityType.MONTHLY,
        Dimension.SERVICE,
      ),
    )
    const prevCostCommand = new GetCostAndUsageCommand(
      this.buildParamsGetCost<GetCostAndUsageCommandInput>(
        prevDateRange,
        filterAws,
        ReportGranularityType.MONTHLY,
        Dimension.SERVICE,
      ),
    )

    try {
      for (const integration of credentialsIntegrations) {
        const { dataWithCurrentPeriod, dataWithPrevPeriod } =
          await this.getDataCostWithComparisonPeriod(
            integration,
            costCommand,
            prevCostCommand,
          )

        const combineData = this.combineGroupServiceDataFromAwsConsole(
          dataWithCurrentPeriod as ResultByTime[],
          dataWithPrevPeriod as ResultByTime[],
        )
        resultsCost = combineData.filter(
          (service) => service.category !== S3_SERVICE,
        )
      }
    } catch (e) {
      this.logger.error(e)
      throw new BadRequestException(ErrorMessage.SOMETHINGS_WRONG)
    }

    return { costServices: resultsCost, filterAws }
  }

  buildParamsGetCost<T>(
    period: DateRange,
    filterAws: any,
    granularity: ReportGranularityType = ReportGranularityType.MONTHLY,
    groupBy: Dimension = Dimension.LINKED_ACCOUNT,
  ): T {
    const mappingFilter = !isEmpty(filterAws)
      ? {
          And: [
            ...filterAws,
            {
              Not: {
                Dimensions: {
                  Key: Dimension.SERVICE,
                  Values: ['Tax'],
                },
              },
            },
          ],
        }
      : {
          Not: {
            Dimensions: {
              Key: Dimension.SERVICE,
              Values: ['Tax'],
            },
          },
        }
    const params = {
      TimePeriod: {
        Start: moment.utc(period.from).format(DATE_FORMAT.DATE),
        End: moment.utc(period.to).format(DATE_FORMAT.DATE),
      },
      Granularity: granularity,
      Metrics: [Metric.UNBLENDED_COST],
      GroupBy: [
        {
          Type: 'DIMENSION',
          Key: groupBy,
        },
      ],
      Filter: mappingFilter,
    }
    return params as T
  }

  async getCostListAwsIntegrations(
    orgId: number,
    period: DateRange,
    perspectiveFilterRules: ScopeFilterType[],
    perspectiveId?: number,
    isCommonService?: boolean,
  ): Promise<{
    costServices: CostAnalyticByIntegration[]
    filterAws: any
  }> {
    let resultsCost = []
    let filterAws: any

    const { current: dateRange, prev: prevDateRange } =
      this.getComparisonPeriod(period)

    const listIntegrations = await this.getListIntegrations(orgId)

    const credentialsIntegrations =
      this.getIntegrationsHaveCredential(listIntegrations)

    const listIntegrationsBelongPerspective =
      await this.getIntegrationsBelongPerspectiveOrTenant(
        orgId,
        perspectiveId,
        [],
        isCommonService,
      )

    const listAwsIntegrations = listIntegrationsBelongPerspective.filter(
      (item) => item.provider === 'AWS',
    )
    const cloudIdentities = listAwsIntegrations.map((item) =>
      item.cloudIdentity.toString(),
    )
    const serviceRule = perspectiveFilterRules.find(
      (item) => item.type === ScopeTypeEnum.SERVICES,
    )

    if (serviceRule && !isEmpty(serviceRule)) {
      filterAws = {
        Dimensions: { Key: serviceRule.type, Values: serviceRule.values },
      }
    } else {
      filterAws = await this.groupFilterAwsServices(
        perspectiveFilterRules,
        orgId,
        true,
      )
      if (filterAws?.And?.length === 0) {
        filterAws = undefined
      } else {
        filterAws = filterAws.And
      }
    }

    const costCommand = new GetCostAndUsageCommand(
      this.buildParamsGetCost<GetCostAndUsageCommandInput>(
        dateRange,
        filterAws,
      ),
    )

    const prevCostCommand = new GetCostAndUsageCommand(
      this.buildParamsGetCost<GetCostAndUsageCommandInput>(
        prevDateRange,
        filterAws,
      ),
    )

    try {
      for (const integration of credentialsIntegrations) {
        const { dataWithCurrentPeriod, dataWithPrevPeriod } =
          await this.getDataCostWithComparisonPeriod(
            integration,
            costCommand,
            prevCostCommand,
          )
        const integrationCost = this.combineGroupIntegrationDataFromAwsConsole(
          dataWithCurrentPeriod as ResultByTime[],
          dataWithPrevPeriod as ResultByTime[],
          listIntegrations as Integration[],
        )
        resultsCost.push(...integrationCost)
      }
    } catch (e) {
      this.logger.error(e)
      throw new BadRequestException(ErrorMessage.SOMETHINGS_WRONG)
    }

    return {
      costServices: resultsCost.filter((item) =>
        isEmpty(filterAws) ? cloudIdentities.includes(item?.id) : item,
      ),
      filterAws: !isEmpty(filterAws) ? filterAws : undefined,
    }
  }

  async getAssetsListAwsByServices(
    orgId: number,
    integrations: IntegrationsBelongPerspectiveOrTenant[],
    period: DateRange,
    category: string,
    perspectiveId?: number,
    filterAws?: any,
  ): Promise<AnalyticAssetListByAccount[]> {
    const resultsCost = []
    const givenDate = moment.utc(period?.to).add(1, 'day').startOf('day')
    const startLast14days = moment.utc().subtract(14, 'days').startOf('day')
    const daysDifference = moment.utc().diff(givenDate, 'days')
    const dateStart = moment.utc(period.from).isAfter(startLast14days)
      ? moment.utc(period.from).startOf('day')
      : moment.utc(startLast14days).startOf('day')
    const withinLast14Days = daysDifference >= 0 && daysDifference <= 13
    if (!category || !withinLast14Days) {
      return []
    }

    const perspectiveFilterRules = await this.getPerspectiveFilterRules(
      orgId,
      perspectiveId,
    )

    const dateRange = {
      from: dateStart.toDate(),
      to: givenDate.toDate(),
    }

    const listIntegrations = await this.getListIntegrations(orgId)

    const credentialsIntegrations =
      this.getIntegrationsHaveCredential(listIntegrations)

    const buildParamsGetCost = (period, filterAws) => {
      const params = {
        TimePeriod: {
          Start: moment.utc(period.from).format(DATE_FORMAT.DATE),
          End: moment.utc(period.to).format(DATE_FORMAT.DATE),
        },
        Granularity: 'MONTHLY',
        Metrics: [Metric.UNBLENDED_COST],
        GroupBy: [
          {
            Type: 'DIMENSION',
            Key: Dimension.RESOURCE_ID,
          },
        ],
        Filter: filterAws,
      }
      return params
    }

    const termIntegrations = integrations.map((item) => {
      const matchingAccount = listIntegrations.find(
        (account) => Number(account.id) === item.id,
      )
      return matchingAccount
        ? {
            id: matchingAccount.id,
            cloudIdentity: matchingAccount.cloudIdentity.toString(),
          }
        : null
    })

    const filterCloudIds = termIntegrations.map((item) =>
      item?.cloudIdentity?.toString(),
    )

    if (!filterAws || !isEmpty(filterAws)) {
      if (perspectiveId) {
        filterAws = await this.groupFilterAwsServices(
          perspectiveFilterRules,
          orgId,
          true,
          filterCloudIds,
        )
        if (filterAws?.And?.length === 0) {
          filterAws = undefined
        } else {
          filterAws = {
            And: [
              ...filterAws.And,
              {
                Dimensions: {
                  Key: Dimension.SERVICE,
                  Values: [category],
                },
              },
            ],
          }
        }
      }
    } else {
      const isExistedMaster = this.getMasterIntegration(credentialsIntegrations)
      if (!isExistedMaster) {
        filterAws = {
          And: [
            {
              Dimensions: {
                Key: Dimension.LINKED_ACCOUNT,
                Values: filterCloudIds,
              },
            },
            {
              Dimensions: {
                Key: Dimension.SERVICE,
                Values: [category],
              },
            },
          ],
        }
      } else {
        filterAws = {
          Dimensions: {
            Key: Dimension.SERVICE,
            Values: [category],
          },
        }
      }
    }

    try {
      for (const integration of credentialsIntegrations) {
        const costCommand = new GetCostAndUsageWithResourcesCommand(
          buildParamsGetCost(dateRange, filterAws),
        )

        const { dataWithCurrentPeriod } =
          await this.getDataCostWithComparisonPeriod(integration, costCommand)
        const groupData = get(dataWithCurrentPeriod, '[0].Groups', [])

        if (groupData.length) {
          const listIds = dataWithCurrentPeriod.map((item) => item?.Keys?.[0])
          const orgQuery =
            IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
          const assetQuery = Prisma.sql`
                SELECT
                  rd.id,
                  rd."cloudId"
                FROM
                  cloud_provider_driver.resource_data rd
                JOIN
                  cloud_provider_driver.job_info ji
                  ON ji.id = rd."jobInfoId"
                JOIN
                  cloud_provider_driver.integration i
                  ON i.id = ji."integrationId"
                ${orgQuery.join}
                JOIN
                  cloud_provider_driver.resource_type rt
                  ON rt.id = ji."resourceTypeId"
                LEFT JOIN
                  cloud_provider_driver.product_mapping pm
                ON
                  pm."resourceDataId" = rd.id
                LEFT JOIN
                  platform_iam."Product"
                ON
                  platform_iam."Product".id = pm."productId"
                WHERE
                  ${orgQuery.where}
                  AND ji."isDeleted" = FALSE
                  AND i."isDeleted" = FALSE
                  AND rd."isDeleted" = FALSE
                  ${
                    perspectiveId
                      ? Prisma.sql`AND pm."productId" = ${perspectiveId}`
                      : Prisma.empty
                  }
                  AND i.id IN (${Prisma.join(
                    integrations.map((item) => item.id),
                  )})
                  AND rd."cloudId" IN (${Prisma.join(listIds)})
                GROUP BY
                  rd.id,
                  rd."cloudId"
              `
          const listAssets = await this.prisma
            .connectSlaveDB()
            .$queryRaw<Record<number, string>[]>(assetQuery)
            .catch((e) => {
              throw e
            })

          groupData.forEach((item) => {
            const currentAsset = listAssets?.find(
              (asset) => asset['cloudId'].toString() === item?.Keys[0],
            )
            if (currentAsset) {
              resultsCost.push({
                currentCost: item?.Metrics?.NetUnblendedCost?.Amount || 0,
                differentCost: null,
                id: currentAsset['id'],
                name: currentAsset['cloudId'],
                previousCost: null,
                subCategory: null,
              })
            } else {
              resultsCost.push({
                currentCost: item?.Metrics?.NetUnblendedCost?.Amount || 0,
                differentCost: null,
                id: null,
                name: item?.Keys[0],
                previousCost: null,
                subCategory: null,
              })
            }
          })
        }
      }
    } catch (e) {
      this.logger.error('Getting resource cost error, cause:', e)
      throw new BadRequestException(ErrorMessage.SOMETHINGS_WRONG)
    }

    return resultsCost
  }

  async getProvidersListByCostTagRule(
    orgId: number,
    integrationIds?: number[],
    perspectiveFilterRules?: ScopeFilterType[],
  ): Promise<IntegrationsBelongPerspectiveOrTenant[]> {
    const integrations: number[] = []
    let tagIds: number[] = []
    perspectiveFilterRules.forEach((rule) => {
      if (rule.type === ScopeTypeEnum.ACCOUNT) {
        integrations.push(...(rule.values as number[]))
      }
      if (rule.type === ScopeTypeEnum.TAG) {
        tagIds = rule.values as number[]
      }
    })

    const tags = await this.prisma.tag.findMany({
      where: {
        id: {
          in: tagIds,
        },
      },
      select: {
        key: true,
        value: true,
      },
    })

    const where: Prisma.IntegrationWhereInput = {
      AND: [
        {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          id: integrationIds?.length
            ? {
                in: integrationIds,
              }
            : undefined,
        },
        {
          DatabricksCostAndUsage: {
            some: {
              OR: [
                ...tags.map((tag) => {
                  return {
                    tags: {
                      path: tag.key,
                      equals: tag.value,
                    },
                  }
                }),
              ],
            },
          },
        },
      ],
    }

    const integrationsBelongPerspective =
      await this.prisma.integration.findMany({
        where,
        select: {
          id: true,
          provider: true,
          name: true,
          cloudIdentity: true,
        },
      })

    return integrationsBelongPerspective
  }

  async getIntegrations(
    orgId: number,
    perspectiveId: number,
    shouldGetDataAwsFromDb: boolean,
    perspectiveFilterRules: ScopeFilterType[],
    integrationIds?: number[],
    isCommonService?: boolean,
  ): Promise<{
    listIntegrations: IntegrationsBelongPerspectiveOrTenant[]
    shouldGetDataAwsFromDb: boolean
  }> {
    // Your existing logic here
    // This function will get list integrations base on product mapping
    let integrations = await this.getIntegrationsBelongPerspectiveOrTenant(
      orgId,
      perspectiveId,
      integrationIds,
      isCommonService,
    )

    // We need to add integration that base on the rule of tags
    const integrationsByTagRule = await this.getProvidersListByCostTagRule(
      orgId,
      integrationIds,
      perspectiveFilterRules,
    )

    // Merge two arrays and remove duplicate
    integrations = _.uniqBy([...integrations, ...integrationsByTagRule], 'id')

    if (perspectiveId) {
      shouldGetDataAwsFromDb = await this.shouldGetDataAwsFromDb(
        orgId,
        perspectiveId,
        perspectiveFilterRules,
        isCommonService,
      )
    }

    return {
      listIntegrations: integrations,
      shouldGetDataAwsFromDb,
    }
  }

  async getUniqueIntegrationsByOrgId(
    orgId: number,
    integrationIds?: number[],
    provider: string = CloudProvider.AWS,
  ): Promise<{
    uniqueAwsIntegrations: Integration[]
    cloudIds: string[]
  }> {
    const hasParent = false

    // Get master and member not add parentId
    const awsIntegrations = await this.getListIntegrationsWithChildren(
      orgId,
      hasParent,
      provider,
      integrationIds,
    )

    const cloudIds = awsIntegrations.map((x) => x?.cloudIdentity?.toString())
    return { uniqueAwsIntegrations: awsIntegrations, cloudIds }
  }

  // TODO: Need to work with Thanh Lui to create common function -> reuseable
  // filterAws as well as awsCostCommand will be used only 1 function to generate params filter
  // first step, we will push this code to production for DRL, so that they can see s3 bucket
  // after that, we will optimize all flow to generate awsFilterParams and awsCostCommand
  async generateAwsFilter(
    orgId: number,
    isCommonService: boolean,
    perspectiveId?: number,
  ): Promise<any> {
    let filterAws: any
    const perspectiveFilterRules = await this.getPerspectiveFilterRules(
      orgId,
      perspectiveId,
      isCommonService,
    )
    const serviceRule = perspectiveFilterRules?.find(
      (item) => item.type === ScopeTypeEnum.SERVICES,
    )

    if (serviceRule && !isEmpty(serviceRule)) {
      filterAws = {
        Dimensions: { Key: serviceRule.type, Values: serviceRule.values },
      }
    } else {
      filterAws = await this.groupFilterAwsServices(
        perspectiveFilterRules,
        orgId,
        true,
      )
      if (filterAws?.And?.length === 0) {
        filterAws = undefined
      }
    }
    return filterAws
  }

  generateAwsCommand(
    dimensionKey: Dimension,
    timePeriod: DateRange,
    granularity: Granularity = Granularity.DAILY,
    searchString?: string,
    groupBy?: GroupDefinition[],
    usageType?: string[],
    cloudIds?: string[],
    filterAws?: any,
  ): GetCostAndUsageCommand {
    let dimensionType: Dimension = Dimension.USAGE_TYPE

    if (searchString === AWS_SEARCH_STRING.DATA_TRANSFER) {
      dimensionType = Dimension.USAGE_TYPE_GROUP
    }

    let dimensionObj = {}

    switch (dimensionType) {
      case Dimension.USAGE_TYPE:
      case Dimension.USAGE_TYPE_GROUP: {
        dimensionObj = {
          Key: dimensionKey,
          Values: usageType,
        }
        break
      }
    }

    const parseFilter = {
      And: [
        {
          Dimensions: dimensionObj,
        },
        {
          Not: {
            Dimensions: {
              Key: Dimension.SERVICE,
              Values: ['Tax'],
            },
          },
        },
      ],
    }

    if (!isEmpty(filterAws)) {
      let mappingFilter
      if (filterAws?.And?.length) {
        mappingFilter = filterAws.And
      } else {
        mappingFilter = [filterAws]
      }
      parseFilter.And = [...parseFilter.And, ...mappingFilter]
    } else {
      const linkedAccount = cloudIds?.length
        ? [
            {
              Dimensions: {
                Key: Dimension.LINKED_ACCOUNT,
                Values: cloudIds,
              },
            },
          ]
        : []
      parseFilter.And = [...parseFilter.And, ...linkedAccount]
    }

    const filter = {
      TimePeriod: {
        Start: moment.utc(timePeriod.from).format(DATE_FORMAT.DATE),
        End: moment.utc(timePeriod.to).format(DATE_FORMAT.DATE),
      },
      Granularity: granularity,
      Filter: parseFilter,
      Metrics: [Metric.UNBLENDED_COST],
      GroupBy: groupBy,
    }

    return new GetCostAndUsageCommand(filter)
  }

  getIntegrationsHaveCredential(listIntegrations: Integration[]) {
    return listIntegrations.filter(
      (integration) => integration.parentId === null,
    )
  }

  createCostAndUsageFilter(
    cloudIdentity: string,
    startDate: string,
    endDate: string,
    tagKey: string,
  ): GetCostAndUsageRequest {
    return {
      TimePeriod: { Start: startDate, End: endDate },
      Granularity: Granularity.DAILY,
      Metrics: [Metric.NET_UNBLENDED_COST, Metric.UNBLENDED_COST],
      GroupBy: [
        { Type: GroupDefinitionType.DIMENSION, Key: Dimension.SERVICE },
        { Type: GroupDefinitionType.TAG, Key: tagKey },
      ],
      Filter: {
        Dimensions: {
          Key: Dimension.LINKED_ACCOUNT,
          Values: [cloudIdentity],
        },
      },
    }
  }

  // for services aws console
  combineGroupServiceDataFromAwsConsole(
    currentData: ResultByTime[],
    prevData: ResultByTime[],
  ): AssetCostCardViewByIntegration[] {
    const combinedData = {}

    function processData(groupData: ResultByTime[], isCurrent?: boolean) {
      groupData.forEach((item: ResultByTime) => {
        item.Groups.forEach((group: Group) => {
          const category = group.Keys[0]
          const amount = parseFloat(group.Metrics.UnblendedCost.Amount)
          const unit = group.Metrics.UnblendedCost.Unit

          if (!combinedData[category]) {
            combinedData[category] = {
              category,
              currentCost: 0,
              prevCost: 0,
              currencyUnit: unit,
              details: [],
              provider: CloudProvider.AWS,
              clickable: true,
              definition: Definition.AWS_CONSOLE,
            }
          }

          combinedData[category][isCurrent ? 'currentCost' : 'prevCost'] +=
            amount
        })
      })
    }

    processData(currentData, true)
    processData(prevData)

    const result: AssetCostCardViewByIntegration[] = Object.values(combinedData)
    return result
  }

  // for linked account aws console
  combineGroupIntegrationDataFromAwsConsole(
    currentData: ResultByTime[],
    prevData: ResultByTime[],
    listIntegrations: Integration[],
  ): CostAnalyticByIntegration[] {
    const combinedData = {}

    function processData(
      groupData: ResultByTime[],
      listIntegrations: Integration[],
      isCurrent?: boolean,
    ) {
      groupData.forEach((item: ResultByTime) => {
        item.Groups.forEach((group: Group) => {
          const cloudIdentityAccount = group.Keys[0]
          const amount = Number(group.Metrics.UnblendedCost.Amount)
          const unit = group.Metrics.UnblendedCost.Unit
          const currentIntegration = listIntegrations.find(
            (account) => cloudIdentityAccount === account.cloudIdentity,
          )

          if (currentIntegration) {
            if (!combinedData[cloudIdentityAccount]) {
              combinedData[cloudIdentityAccount] = {
                current: 0,
                prev: 0,
                diff: 0,
                accountId: currentIntegration.id,
                name: currentIntegration.name,
                id: currentIntegration.cloudIdentity,
                provider: CloudProvider.AWS,
                currencyUnit: unit,
              }
            }

            combinedData[cloudIdentityAccount][
              isCurrent ? 'current' : 'prev'
            ] += amount
          }
        })
      })
    }

    processData(currentData, listIntegrations, true)
    processData(prevData, listIntegrations)

    const result: CostAnalyticByIntegration[] = Object.values(combinedData).map(
      (data: CostAnalyticByIntegration) => ({
        ...data,
        diff: data.current - data.prev,
      }),
    )
    return result
  }

  combineServicesData(
    response: PromiseSettledResult<AssetCostCardViewByIntegration[]>,
    dataType: DataTypeCostServiceEnum,
    dataCost: AssetCostCardViewByIntegration[],
    orgId: number,
  ) {
    if (!response) {
      return dataCost
    }

    const isFulfilled = response.status === 'fulfilled'
    const valueResponse = get(response, 'value', [])

    if (!isFulfilled) {
      this.logger.error(`${response.reason} by orgId = ${orgId}`)
      return dataCost
    }

    switch (dataType) {
      case DataTypeCostServiceEnum.SERVICE_DATABASE: {
        dataCost = [
          ...this.aggregateAssetsCostCardViewByProvider(valueResponse),
        ]
        // TODO: remove after verify successfully
        this.logger.log(
          `__Done get data from DB by orgId = ${orgId}`,
          moment.utc().format(DATE_FORMAT.FULL_PG),
        )
        break
      }

      case DataTypeCostServiceEnum.SERVICE_AWS_CONSOLE: {
        const costServices: AssetCostCardViewByIntegration[] =
          valueResponse['costServices'] || []
        dataCost = [
          ...dataCost.filter((item) => item.provider !== CloudProvider.AWS),
          ...costServices,
        ]
        // TODO: remove after verify successfully
        this.logger.log(
          `__Done get data services from Aws Console by orgId = ${orgId}`,
          moment.utc().format(DATE_FORMAT.FULL_PG),
        )
        break
      }

      case DataTypeCostServiceEnum.SPECIAL_SERVICE_AWS_CONSOLE: {
        const mappingSpecialServices = valueResponse.map(
          (record: CostSummaryByIntegrationType) => ({
            ...record,
            details: [],
            currencyUnit: CurrencyUnit.USD,
            provider: CloudProvider.AWS,
            clickable: true,
            definition: Definition.AWS_CONSOLE,
          }),
        ) as AssetCostCardViewByIntegration[]
        dataCost = [...dataCost, ...mappingSpecialServices]
        // TODO: remove after verify successfully
        this.logger.log(
          `__Done get special services from Aws Console by orgId = ${orgId}`,
          moment.utc().format(DATE_FORMAT.FULL_PG),
        )
        break
      }
      default:
        break
    }
    return dataCost
  }

  // validate data in table aws cost by services is empty or not
  async validateDataAwsGroupByServiceLevel(
    orgId: number,
    perspectiveId?: number,
  ): Promise<boolean> {
    const query = !perspectiveId
      ? Prisma.sql`
      SELECT COUNT(1) AS total
      FROM
        cloud_provider_driver.aws_resource_tag art
      WHERE
        art."orgId" = ${orgId}
    `
      : Prisma.sql`
      SELECT COUNT(1) AS total
        FROM
          cloud_provider_driver.aws_resource_tag art
        LEFT JOIN
          cloud_provider_driver."_AwsResourceTagToTag" artm
        ON
          art.id = artm."A"
        LEFT JOIN
          cloud_provider_driver.tag t
        ON
          t.id = artm."B"
        LEFT JOIN
          platform_iam."Product" AS p
        ON
          t."value" = p."name"
        WHERE
          art."orgId" = ${orgId}
        AND t."value" IS NOT NULL
        AND t."value" != ''
        AND p.id = ${perspectiveId}
        AND p."isDeleted" = FALSE
    `

    try {
      const result = await this.prisma
        .connectSlaveDB()
        .$queryRaw<{ total: number }[]>(query)
      return result[0]?.total > 0
    } catch (e) {
      this.logger.error('Fail to validate AWS data group by service, cause:', e)
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }
  }

  // if data in table aws_cost_by_services available
  // get data for perspective base on perspectiveId
  // currently this logic apply for DRL
  async getDataAwsGroupByServiceLevel(
    orgId: number,
    perspectiveId?: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<{
    costServices: AssetCostCardViewByIntegration[]
  }> {
    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }
    const prevPeriod = DateUtil.getPrevDateRange(
      currentPeriod,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )

    const byCurrentPeriod = Prisma.sql`
      art.date >= ${currentPeriod.from}
      AND art.date < ${currentPeriod.to}
    `
    const byPrevPeriod = Prisma.sql`
      art.date >= ${prevPeriod.from}
      AND art.date < ${prevPeriod.to}
    `

    const query = perspectiveId
      ? Prisma.sql`
      SELECT
        art.service as category,
        SUM(
          CASE
            WHEN ${byCurrentPeriod}
              THEN art."unblendedCost"
            ELSE 0
          END
        ) AS "currentCost",
        SUM(
          CASE
            WHEN ${byPrevPeriod}
              THEN art."unblendedCost"
            ELSE 0
          END
        ) AS "prevCost"
      FROM
        cloud_provider_driver.aws_resource_tag art
      LEFT JOIN
        cloud_provider_driver."_AwsResourceTagToTag" artm
      ON
        art.id = artm."A"
      LEFT JOIN
        cloud_provider_driver.tag t
      ON
        t.id = artm."B"
      LEFT JOIN
          platform_iam."Product" AS p
      ON
          t."value" = p."name"
      WHERE
          art."orgId" = ${orgId}
        AND t."value" IS NOT NULL
        AND t."value" != ''
        AND p.id = ${perspectiveId}
        AND p."isDeleted" = FALSE
        ${
          integrationIds?.length
            ? Prisma.sql`AND art."integrationId" IN (${Prisma.join(
                integrationIds,
              )})`
            : Prisma.empty
        }
        AND (
          (${byCurrentPeriod})
          OR
          (${byPrevPeriod})
        )
      GROUP BY
        art.service
    `
      : Prisma.sql`
      SELECT
        art.service as category,
        SUM(
          CASE
            WHEN ${byCurrentPeriod}
              THEN art."unblendedCost"
            ELSE 0
          END
        ) AS "currentCost",
        SUM(
          CASE
            WHEN ${byPrevPeriod}
              THEN art."unblendedCost"
            ELSE 0
          END
        ) AS "prevCost"
      FROM
        cloud_provider_driver.aws_resource_tag art
      LEFT JOIN
        cloud_provider_driver."_AwsResourceTagToTag" artm
      ON
        art.id = artm."A"
      LEFT JOIN
        cloud_provider_driver.tag t
      ON
        t.id = artm."B"
      WHERE
        art."orgId" = ${orgId}
        ${
          integrationIds?.length
            ? Prisma.sql`AND art."integrationId" IN (${Prisma.join(
                integrationIds,
              )})`
            : Prisma.empty
        }
        AND (
          (${byCurrentPeriod})
          OR
          (${byPrevPeriod})
        )
      GROUP BY
        art.service
    `
    try {
      const result = await this.prisma
        .connectSlaveDB()
        .$queryRaw<AssetCostCardViewByPerspective[]>(query)

      const mappingResult = result.map((record) => {
        // flag to get list resources detail in DB instead of AWS console
        // in case existed in DB (aws_resource_tag)
        const definition =
          record.category === S3_SERVICE ? Definition.AWS_CONSOLE : null

        const category =
          record.category === S3_SERVICE
            ? AWS_SEARCH_STRING.S3
            : record.category
        return {
          ...record,
          category,
          currencyUnit: CurrencyUnit.USD,
          details: [],
          provider: CloudProvider.AWS,
          clickable: true,
          definition,
        }
      }) as AssetCostCardViewByIntegration[]
      return {
        costServices: mappingResult,
      }
    } catch (e) {
      this.logger.error('Failed to get AWS data group by service, cause:', e)
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }
  }

  buildQueryAssetsByTagPerspective({
    orgId,
    perspectiveId,
    integrationIds,
    services,
    isGetDataByPeriod,
    period,
  }: {
    orgId: number
    perspectiveId: number
    integrationIds?: number[]
    services: string[]
    isGetDataByPeriod: boolean
    period?: DateRange
  }): Prisma.Sql {
    let fieldSelected: Prisma.Sql = Prisma.sql`TRUE`
    let conditionWhere: Prisma.Sql = Prisma.empty

    if (isGetDataByPeriod) {
      const prevPeriod = DateUtil.getPrevDateRange(
        period,
        COMPARISON_UNIT.PREVIOUS_MONTH,
      )

      const byCurrentPeriodQuery = Prisma.sql`
        art.date >= ${period.from}
        AND art.date < ${period.to}
      `

      const byPrevPeriodQuery = Prisma.sql`
        art.date >= ${prevPeriod.from}
        AND art.date < ${prevPeriod.to}
      `

      const prevCostQuery = Prisma.sql`
        SUM(
            CASE
                WHEN ${byPrevPeriodQuery}
                THEN art."unblendedCost" ELSE NULL
            END
        )
      `

      const currentCostQuery = Prisma.sql`
        SUM(
            CASE
                WHEN ${byCurrentPeriodQuery}
                THEN art."unblendedCost" ELSE NULL
            END
        )
      `
      fieldSelected = Prisma.sql`
        ${prevCostQuery} AS "previousCost",
        ${currentCostQuery} AS "currentCost",
        (${currentCostQuery}) - (${prevCostQuery}) AS "differentCost",
        NULL AS "subCategory"
      `
      conditionWhere = Prisma.sql`
        AND
        (
            (${byCurrentPeriodQuery})
          OR
            (${byPrevPeriodQuery})
        )
        ${
          integrationIds?.length
            ? Prisma.sql`AND art."integrationId" IN (${Prisma.join(
                integrationIds,
              )})`
            : Prisma.empty
        }
      `
    }

    const query = Prisma.sql`
      SELECT
        art."resourceId" AS name,
        art.service AS service,
        ${fieldSelected}
      FROM
        cloud_provider_driver.aws_resource_tag art
      LEFT JOIN
        cloud_provider_driver."_AwsResourceTagToTag" artm
      ON
        art.id = artm."A"
      LEFT JOIN
        cloud_provider_driver.tag t
      ON
        t.id = artm."B"
      LEFT JOIN
          platform_iam."Product" AS p
      ON
          t."value" = p."name"
      WHERE
          art."orgId" = ${orgId}
          AND t.value != ''
          AND t.value IS NOT NULL
          AND p.id = ${perspectiveId}
          AND p."isDeleted" = FALSE
          AND art.service IN (${Prisma.join(services)})
          ${conditionWhere}
      GROUP BY
          art."resourceId", art.service
    `
    return query
  }

  buildQueryAssetsInSpendPage({
    orgId,
    integrationIds,
    services,
    isGetDataByPeriod,
    period,
  }: {
    orgId: number
    integrationIds?: number[]
    services: string[]
    isGetDataByPeriod: boolean
    period?: DateRange
  }): Prisma.Sql {
    let fieldSelected: Prisma.Sql = Prisma.sql`TRUE`
    let conditionWhere: Prisma.Sql = Prisma.empty

    if (isGetDataByPeriod) {
      const prevPeriod = DateUtil.getPrevDateRange(
        period,
        COMPARISON_UNIT.PREVIOUS_MONTH,
      )

      const byCurrentPeriodQuery = Prisma.sql`
        art.date >= ${period.from}
        AND art.date < ${period.to}
      `

      const byPrevPeriodQuery = Prisma.sql`
        art.date >= ${prevPeriod.from}
        AND art.date < ${prevPeriod.to}
      `

      const prevCostQuery = Prisma.sql`
        SUM(
            CASE
                WHEN ${byPrevPeriodQuery}
                THEN art."unblendedCost" ELSE NULL
            END
        )
      `

      const currentCostQuery = Prisma.sql`
        SUM(
            CASE
                WHEN ${byCurrentPeriodQuery}
                THEN art."unblendedCost" ELSE NULL
            END
        )
      `
      fieldSelected = Prisma.sql`
        ${prevCostQuery} AS "previousCost",
        ${currentCostQuery} AS "currentCost",
        (${currentCostQuery}) - (${prevCostQuery}) AS "differentCost",
        NULL AS "subCategory"
      `
      conditionWhere = Prisma.sql`
        AND
        (
            (${byCurrentPeriodQuery})
          OR
            (${byPrevPeriodQuery})
        )
        ${
          integrationIds?.length
            ? Prisma.sql`AND art."integrationId" IN (${Prisma.join(
                integrationIds,
              )})`
            : Prisma.empty
        }
      `
    }

    const query = Prisma.sql`
      SELECT
        art."resourceId" AS name,
        art.service AS service,
        ${fieldSelected}
      FROM
        cloud_provider_driver.aws_resource_tag art
      WHERE
          art."orgId" = ${orgId}
          AND art.service IN (${Prisma.join(services)})
          ${conditionWhere}
      GROUP BY
          art."resourceId", art.service
    `
    return query
  }

  async getAssetsInSpendPage(
    orgId: number,
    integrationId: number,
    service: string,
    period: DateRange,
  ): Promise<{
    data: AnalyticAssetListByAccount[]
    query: Prisma.Sql
  }> {
    if (!service) {
      throw new BadRequestException(`There is no data founded!`)
    }

    const query = this.buildQueryAssetsInSpendPage({
      orgId,
      services: [service],
      isGetDataByPeriod: true,
      period,
      ...(integrationId && { integrationIds: [integrationId] }),
    })

    try {
      const result = await this.prisma
        .connectSlaveDB()
        .$queryRaw<AnalyticAssetListByAccount[]>(query)

      return {
        data: result,
        query,
      }
    } catch (e) {
      this.logger.error(
        'Failed to get resources data group by service, cause:',
        e,
      )
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }
  }

  // validate data in table aws resource tag is empty or not
  async getResourceIdServiceByTagPerspective(
    orgId: number,
    perspectiveId?: number,
    integrationIds?: number[],
    services?: string[],
  ): Promise<ResourceIdService[]> {
    const notExistedOrSpecialService =
      !perspectiveId ||
      !services?.length ||
      services?.includes(AWS_SEARCH_STRING.S3)

    if (notExistedOrSpecialService) {
      return []
    }
    const query = this.buildQueryAssetsByTagPerspective({
      orgId,
      perspectiveId,
      services,
      isGetDataByPeriod: false,
      integrationIds,
    })

    try {
      const result = await this.prisma
        .connectSlaveDB()
        .$queryRaw<ResourceIdService[]>(query)
      return result
    } catch (e) {
      this.logger.error('Failed to get _ResourceIdService, cause:', e)
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }
  }

  async getAssetsByTagPerspective(
    orgId: number,
    perspectiveId: number,
    integrationId: number,
    service: string,
    period: DateRange,
  ): Promise<{
    data: AnalyticAssetListByAccount[]
    query: Prisma.Sql
  }> {
    if (!perspectiveId || !service) {
      throw new BadRequestException(`There is no data founded!`)
    }

    const query = this.buildQueryAssetsByTagPerspective({
      orgId,
      perspectiveId,
      services: [service],
      isGetDataByPeriod: true,
      period,
      ...(integrationId && { integrationIds: [integrationId] }),
    })

    try {
      const result = await this.prisma
        .connectSlaveDB()
        .$queryRaw<AnalyticAssetListByAccount[]>(query)

      return {
        data: result,
        query,
      }
    } catch (e) {
      this.logger.error(
        'Failed to get resources data group by service, cause:',
        e,
      )
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }
  }

  getMasterIntegration(listIntegration: Integration[]) {
    return listIntegration?.find(
      (integration) =>
        integration.integrationType === IntegrationType.MASTER &&
        integration.parentId === null,
    )
  }

  getDateByFrequencyQuery(frequency: Frequency, table: string): Prisma.Sql {
    const frequencyType = {
      DAILY: Prisma.sql([`DATE_TRUNC('DAY', ${table}."date")`]),
      MONTHLY: Prisma.sql([`DATE_TRUNC('MONTH', ${table}."date")`]),
      QUARTERLY: Prisma.sql([`DATE_TRUNC('QUARTER', ${table}."date")`]),
      YEARLY: Prisma.sql([`DATE_TRUNC('YEAR', ${table}."date")`]),
    }
    return frequencyType[frequency] || Prisma.empty
  }
}
