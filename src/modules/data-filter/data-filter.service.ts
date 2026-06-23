import {
  AwsEc2OperatingSystems,
  AwsEc2PaymentTypes,
  AzureVmPaymentTypes,
  GcpComputeOperatingSystems,
  GcpComputePaymentTypes,
  SkuAzureVmRecommendationTypeLabel,
  SkuTimeOptionLabel,
  AwsRdsDatabaseEngine,
  AwsRdsDeploymentOption,
} from './../sku-analysis/constants/sku-analysis.constant'
import { ScopeTypeEnum } from '../../common/enums/scope-type.enum'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { DataFilterQueryDto } from './dto/data-filter-query.dto'
import TagDataFilterTransform from '../../common/transforms/data-filter/tag-data-filter.transform'
import { TagType } from '../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { ErrorMessage } from '../../common/constants/error-message.constant'
import { FilterTypeEnum } from '../../common/enums/filter-types.enum'
import { ResourceTypeEnum } from '../../common/enums/resource-types.enum'
import AzDataFilterTransform from '../../common/transforms/data-filter/az-data-filter.transform'
import ProviderDataFilterTransform from '../../common/transforms/data-filter/provider-filter.transform'
import RegionDataFilterTransform from '../../common/transforms/data-filter/region-data-filter.transform'
import ResourceStateDataFilterTransform from '../../common/transforms/data-filter/resource-state-filter.transform'
import ResourceTypeDataFilterTransform from '../../common/transforms/data-filter/resource-type-filter.transform'
import { PerspectiveHierarchyType } from '../../common/enums/perspective-type.enum'
import { DataFilterType } from '../../common/types/data-filter'
import { PrismaService } from '../prisma/prisma.service'
import { FindManyTagDto } from '../tag/dto/find-many-tag.dto'
import {
  PlatformIAMUtils,
  PrismaUtils,
  RedisCacheUtils,
  StringUtils,
} from '../../utils'
import IntegrationDataFilterTransform from '../../common/transforms/data-filter/integration-filter.transform'
import IntegrationStatusDataFilterTransform from '../../common/transforms/data-filter/integration-status-filter.transform'
import { CustomDataFilterInput } from './dto/custom-data-filter.input.dto'
import ProductDataFilterTransform from '../../common/transforms/data-filter/product-filter.transform'
import RecommenderTypeDataFilterTransform from '../../common/transforms/data-filter/recommender-type-filter.transform'
import AssetFilterTransform from '../../common/transforms/data-filter/asset-filter.transform'
import { APP_NAME_CACHE_KEY } from '../../common/constants/redis-cache-key.constants'
import { RedisCacheService } from '../redis-cache/redis-cache.service'
import { PreConditionFilter } from '@modules/data-filter/dto/pre-condition-filter'
import { CloudverseTagKeyEnum } from '../../common/enums/cloudverse-tag-key.enum'
import ContainerClusterStateDataFilterTransform from '@common/transforms/data-filter/container-cluster-state-filter.transform'
import {
  Container,
  Integration,
  IntegrationType,
  PerspectiveType,
  Prisma,
  RegionMapping,
  ResourceData,
  ResourceType,
} from '@prisma/client'
import ContainerPodStateDataFilterTransform from '@common/transforms/data-filter/container-pod-state-filter.transform'
import ContainerNamespaceStateDataFilterTransform from '@common/transforms/data-filter/container-namespace-state-filter.transform'
import ContainerNodePricingModelDataFilterTransform from '@common/transforms/data-filter/container-node-pricing-model-filter.transform'
import ContainerNodeInstanceTypeDataFilterTransform from '@common/transforms/data-filter/container-node-instance-type-filter.transform'
import {
  CustomRecommendationSubTypeEnum,
  RECOMMENDATION_CATEGORY_MAPPING,
  RECOMMENDATION_CATEGORY_RESOURCE_LABEL,
  RECOMMENDATION_SUBTYPE_LABEL_MAPPING,
  RECOMMENDATION_TYPE_LABEL_MAPPING,
} from '@common/enums/recommendation-types.enum'
import { SERVICE_GROUPS } from '@common/constants/service-categories-map.constant'
import { ReportStatus } from '@common/enums/report-status.enum'
import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { FilterConditionType } from '@common/types/filter-condition'
import { SharedService } from '@modules/shared/shared.service'
import { CurrencyService } from '@modules/currency/currency.service'
import { UNTAGGED_VALUE } from '@common/constants/resource-data.constant'
import { RecommendationOverviewEnum } from '@common/enums/recommendation-overview.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { CreditDiscountTypeLabel } from '@common/enums/credit-discount.enum'
import { ScopePerspectiveHierarchyTypeEnum } from '@common/enums/scope-perspective-hierarchy-type.enum'
import { ProductInfoInterface } from '@common/interfaces/product/product.interface'
import {
  LookerReportCategoryLabel,
  LookerReportTypeLabel,
} from '@modules/looker-reports/enums/looker-reports.enums'
import {
  CombinedReportLookerCategoryLabel,
  CombinedReportLookerTypeLabel,
} from '@modules/report/enums/combined-report-looker.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import isEmpty from 'lodash/isEmpty'
import { RecommendationGeneratedSourceEnum } from '@common/enums/recommendation-generated-source.enum'
import { DURATION } from '@common/constants/time.constant'
import { ResourceState } from '@modules/cloud-resources/container/persistent-volumes/enum/resourceDataState.enum'
import IntegrationUtils from '@utils/integration.utils'
import {
  AwsRegionMapping,
  AzureRegionMapping,
  GcpRegionMapping,
} from '@modules/sku-analysis/constants/sku-analysis.constant'
import {
  SkuTier,
  SkuTenancy,
  SkuTimeOption,
  SkuVmRecommendationType,
} from '@modules/sku-analysis/enums/sku-analysis.enums'
import { PerspectiveDiscountConfigType } from '@common/enums/perspective-discount-config-type.enum'
import {
  COST_AND_USAGE_COLUMN_MAPPING,
  COST_AND_USAGE_TABLE_MAPPING,
} from '../cost-and-usage/constants/cost-and-usage.constant'
import { CostAndUsageLineItemColumn } from '../../common/enums/cost-and-usage-lineitem-column.enum'
import ProductUtils from '../../utils/product.utils'
import { DateRange } from '../../common/entities/date-range.entity'
import { ScopeFilterType } from '../../common/types/scope-filter'
import { CostAndUsageService } from '../cost-and-usage/cost-and-usage.service'
import { LineItemFilter } from '../cost-and-usage/dto/find-many-line-item-input'
import { CostAndUsageFactory } from '../cost-and-usage/factory/cost-and-usage.factory'
import { createHash } from 'crypto'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'
import { regionMappings } from '@common/constants/data-region-mapping-seed.constant'
import { DataSeed } from '@common/constants/data-seed.constant'

@Injectable()
export class DataFilterService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redisCacheService: RedisCacheService,
    private readonly sharedService: SharedService,
    private readonly costAndUsageService: CostAndUsageService,
    private readonly currencyService: CurrencyService,
    private readonly clickhouseService: ClickHouseService,
  ) {}

  private logger = new Logger(DataFilterService.name)
  private inventoryRegionMappingIndexCache?: Map<
    string,
    Map<string, { region: string; city: string }>
  >
  private inventoryResourceTypeLabelCache?: Map<string, string>

  async dataFilter(
    orgId: number,
    filterType: FilterTypeEnum,
    query?: DataFilterQueryDto,
    accessToken?: string,
    preConditions?: [PreConditionFilter],
    perspectiveId?: number,
  ): Promise<DataFilterType[]> {
    // Build key from orgId and filterType to get data from cache
    const filterKey = this.buildFilterCacheKey(orgId, filterType)
    const hasScopedInput =
      Boolean(perspectiveId) ||
      Boolean(preConditions?.length) ||
      Boolean(query && Object.keys(query).length)
    const canUseDefaultCache = !hasScopedInput

    // Get data from cache
    const cachedData = canUseDefaultCache
      ? await this.redisCacheService.get(filterKey)
      : null

    if (cachedData && filterType !== FilterTypeEnum.TAG) {
      return cachedData
    }

    let result = []
    switch (filterType) {
      case FilterTypeEnum.PROVIDER: {
        result = await this.listProviderFilterByOrgFromInventory(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.CONTAINER_PROVIDER: {
        result = await this.listContainerProviderFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.REGION: {
        result = await this.listRegionFilterByOrgFromInventory(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.AZ: {
        result = await this.listAZFilterByOrgFromInventory(orgId, preConditions)
        break
      }
      case FilterTypeEnum.RESOURCE_TYPE: {
        result = await this.listResourceTypeFilterByOrgFromInventory(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.STATUS: {
        result = await this.listResourceDataStatusFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.RESOURCE_STATE: {
        result = await this.listResourceStateFilterByOrgFromInventory(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.CONTAINER_CLUSTER_STATE: {
        result = await this.listContainerClusterStateFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.CONTAINER_NODE_STATE: {
        result = await this.listContainerNodeStateFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.CONTAINER_POD_STATE: {
        result = await this.listContainerPodStateFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.CONTAINER_NAMESPACE_STATE: {
        result = await this.listContainerNamespaceStateFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.CONTAINER_NODE_PRICING_MODEL: {
        result = await this.listContainerPricingModelFilterByOrg(orgId)
        break
      }
      case FilterTypeEnum.CONTAINER_NODE_INSTANCE_TYPE: {
        result = await this.listContainerInstanceTypeFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.TAG: {
        const tagCacheKey = this.buildTagFilterCacheKey(
          orgId,
          query,
          preConditions,
          perspectiveId,
        )
        const cachedTagData = await this.redisCacheService.get(tagCacheKey)
        if (cachedTagData) {
          return cachedTagData
        }
        result = await this.listTagFilterByOrgFromInventory(
          orgId,
          preConditions,
          query,
        )
        await this.redisCacheService.set(tagCacheKey, result, {
          ttl: DURATION._5_MIN_S,
        })
        break
      }

      case FilterTypeEnum.DEPARTMENT: {
        result = await this.listDeptFilterByOrg(orgId, accessToken)
        break
      }

      case FilterTypeEnum.INTEGRATION_ID: {
        result = await this.listIntegrationFilterByOrgFromInventory(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.INTEGRATION_STATUS: {
        result = await this.listIntegrationStatusFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.REPORT_CATEGORY: {
        result = await this.listReportCategoryFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.REPORT_GRANULARITY: {
        result = await this.listReportGranularityFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.REPORT_STATUS: {
        result = await this.listReportStatusFilterByOrg()
        break
      }
      case FilterTypeEnum.RI_INSTANCE_TYPE: {
        result = await this.listRiSpFilter(
          orgId,
          FilterTypeEnum.RI_INSTANCE_TYPE,
        )
        break
      }
      case FilterTypeEnum.RI_SERVICE: {
        result = await this.listRiServiceFilter(
          orgId,
          FilterTypeEnum.RI_SERVICE,
          preConditions,
        )
        break
      }
      case FilterTypeEnum.RI_STATUS: {
        let filter = null
        if (preConditions) {
          filter = preConditions[0]
        }
        result = await this.listRiSpFilter(
          orgId,
          FilterTypeEnum.RI_STATUS,
          filter,
        )
        break
      }
      case FilterTypeEnum.SP_INSTANCE_TYPE: {
        result = await this.listRiSpFilter(
          orgId,
          FilterTypeEnum.SP_INSTANCE_TYPE,
        )
        break
      }
      case FilterTypeEnum.SP_TYPE: {
        result = await this.listRiSpFilter(orgId, FilterTypeEnum.SP_TYPE)
        break
      }
      case FilterTypeEnum.SP_STATUS: {
        result = await this.listRiSpFilter(orgId, FilterTypeEnum.SP_STATUS)
        break
      }

      case FilterTypeEnum.BUDGET_PERSPECTIVE: {
        result = await this.listBudgetFilter(
          orgId,
          FilterTypeEnum.BUDGET_PERSPECTIVE,
        )
        break
      }

      case FilterTypeEnum.BUDGET_ACCOUNT: {
        result = await this.listBudgetFilter(
          orgId,
          FilterTypeEnum.BUDGET_ACCOUNT,
        )
        break
      }

      case FilterTypeEnum.BUDGET_PROVIDER: {
        result = await this.listBudgetFilter(
          orgId,
          FilterTypeEnum.BUDGET_PROVIDER,
        )
        break
      }

      case FilterTypeEnum.BUDGET_OWNERS: {
        result = await this.listBudgetFilter(
          orgId,
          FilterTypeEnum.BUDGET_OWNERS,
        )
        break
      }

      case FilterTypeEnum.BUDGET_PERIOD: {
        result = await this.listBudgetFilter(
          orgId,
          FilterTypeEnum.BUDGET_PERIOD,
        )
        result = result.map((item) => {
          if (item.label === 'Yearly') {
            item.label = 'Annual'
          }
          return item
        })
        break
      }

      case FilterTypeEnum.BUDGET_TYPE: {
        result = await this.listBudgetFilter(orgId, FilterTypeEnum.BUDGET_TYPE)
        break
      }

      case FilterTypeEnum.BUDGET_STATUS: {
        result = await this.listBudgetFilter(
          orgId,
          FilterTypeEnum.BUDGET_STATUS,
        )
        break
      }

      case FilterTypeEnum.PERSPECTIVE_OWNER: {
        result = await this.listDynamicPerspectiveOwners(orgId)
        break
      }

      case FilterTypeEnum.PERSPECTIVE_CATEGORY: {
        result = await this.listEntityCategory(orgId)
        break
      }

      case FilterTypeEnum.COMMON_SERVICE_CATEGORY: {
        result = await this.listCommonServiceCategory(orgId)
        break
      }

      case FilterTypeEnum.CREDIT_CONFIG_TYPE: {
        result = await this.listCreditConfigType(orgId)
        break
      }

      case FilterTypeEnum.CREDIT_TYPE: {
        result = await this.listCreditType(orgId)
        break
      }
      case FilterTypeEnum.INTEGRATION_PERSPECTIVE: {
        result = await this.getIntegrationsBelongPerspectiveOrTenant(
          orgId,
          perspectiveId,
        )
        break
      }
      case FilterTypeEnum.LOOKER_REPORT_CATEGORY: {
        result = await this.listLookerReportCategory(orgId)
        break
      }
      case FilterTypeEnum.LOOKER_REPORT_TYPE: {
        result = await this.listLookerReportType(orgId)
        break
      }
      case FilterTypeEnum.COMBINED_REPORT_LOOKER_CATEGORY: {
        result = await this.listCombinedReportLookerCategory(orgId)
        break
      }
      case FilterTypeEnum.COMBINED_REPORT_LOOKER_TYPE: {
        result = await this.listCombinedReportLookerType(orgId)
        break
      }
      case FilterTypeEnum.CLUSTER_NAME: {
        result = await this.listClusterName(orgId)
        break
      }
      case FilterTypeEnum.PV_STATUS: {
        result = await this.listPvStatus()
        break
      }
      case FilterTypeEnum.PVC_STATUS: {
        result = await this.listPvcStatus()
        break
      }

      case FilterTypeEnum.RECOMMENDATION_GENERATED_BY: {
        result = [
          {
            label: RecommendationGeneratedSourceEnum.CLOUDVERSE,
            value: 'true',
          },
          {
            label: RecommendationGeneratedSourceEnum.CLOUD_PROVIDER,
            value: 'false',
          },
        ]
        break
      }

      case FilterTypeEnum.RECOMMENDATION_STATE: {
        result = [
          {
            label: 'Dismissed',
            value: RecommendationState.DISMISSED,
          },
          {
            label: 'Active',
            value: RecommendationState.ACTIVE,
          },
        ]
        break
      }

      case FilterTypeEnum.RECOMMENDATION_PROVIDER: {
        result = await this.listRecommendProviderFilterByOrg(orgId)
        break
      }

      case FilterTypeEnum.RECOMMENDATION_INTEGRATION_ID: {
        result = await this.listRecommendAccountFilterByOrg(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.RECOMMENDATION_REGION: {
        result = await this.listRecommendRegionFilterByOrg(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.RECOMMENDATION_TYPE: {
        result = await this.listRecommendationTypeFilterByOrg(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.RECOMMENDATION_SERVICE: {
        result = await this.listRecommendationServiceFilterByOrg(
          orgId,
          preConditions,
        )
        break
      }

      case FilterTypeEnum.RECOMMENDATION_RESOURCE_TYPE: {
        result = this.listRecommendationResourceTypeFilter()
        break
      }

      case FilterTypeEnum.RECOMMENDATION_RESOURCE_SUBTYPE: {
        result = this.listRecommendationResourceSubtypeFilter(preConditions)
        break
      }

      case FilterTypeEnum.RECOMMENDATION_SERVICE_GROUPS: {
        result = this.listRecommendationServiceGroupsFilter(preConditions)
        break
      }

      case FilterTypeEnum.LINE_ITEM_CURRENCY: {
        result = await this.listLineItemFilterByColumnName(
          orgId,
          Prisma.AwsCostAndUsageScalarFieldEnum.line_item_currency_code,
        )
        break
      }

      case FilterTypeEnum.LINE_ITEM_TYPE: {
        result = await this.listLineItemFilterByColumnName(
          orgId,
          Prisma.AwsCostAndUsageScalarFieldEnum.line_item_line_item_type,
        )
        break
      }

      case FilterTypeEnum.LINE_ITEM_OPERATION: {
        result = await this.listLineItemFilterByColumnName(
          orgId,
          Prisma.AwsCostAndUsageScalarFieldEnum.line_item_operation,
        )
        break
      }
      case FilterTypeEnum.LINE_ITEM_PRODUCT_CODE: {
        result = await this.listLineItemFilterByColumnName(
          orgId,
          Prisma.AwsCostAndUsageScalarFieldEnum.line_item_product_code,
        )
        break
      }
      case FilterTypeEnum.SKU_AWS_REGION: {
        result = await this.listSkuAwsRegionFilter(orgId)
        break
      }
      case FilterTypeEnum.SKU_AZURE_REGION: {
        result = await this.listSkuAzureRegionFilter(orgId)
        break
      }
      case FilterTypeEnum.SKU_GCP_REGION: {
        result = await this.listSkuGcpRegionFilter(orgId)
        break
      }
      case FilterTypeEnum.SKU_AZURE_TIER: {
        result = this.listSkuAzureTierFilter()
        break
      }
      case FilterTypeEnum.SKU_TIME_OPTION: {
        result = this.listSkuTimeOptionFilter()
        break
      }
      case FilterTypeEnum.SKU_AZURE_PAYMENT_TYPE: {
        result = this.listAzurePaymentTypeFilter()
        break
      }
      case FilterTypeEnum.SKU_AWS_PAYMENT_TYPE: {
        result = this.listSkuAwsPaymentTypeFilter()
        break
      }
      case FilterTypeEnum.SKU_GCP_PAYMENT_TYPE: {
        result = this.listSkuGcpPaymentTypeFilter()
        break
      }
      case FilterTypeEnum.SKU_AWS_OPERATING_SYSTEM: {
        result = this.listSkuAwsEc2OperatingSystemFilter()
        break
      }
      case FilterTypeEnum.SKU_AWS_TENANCY: {
        result = this.listSkuAwsTenancyFilter()
        break
      }
      case FilterTypeEnum.SKU_GCP_OPERATING_SYSTEM: {
        result = this.listSkuGcpComputeOperatingSystemFilter()
        break
      }
      case FilterTypeEnum.SKU_AZURE_VM_RECOMMENDATION_TYPE: {
        result = await this.listAzureVmRecommendationTypeFilter()
        break
      }
      case FilterTypeEnum.SKU_AWS_RDS_DATABASE_ENGINE: {
        result = this.listSkuAwsRdsDatabaseEngineFilter()
        break
      }
      case FilterTypeEnum.SKU_AWS_RDS_DEPLOYMENT_OPTION: {
        result = this.listSkuAwsRdsDeploymentOptionFilter()
        break
      }
      case FilterTypeEnum.SKU_AWS_RDS_PAYMENT_TYPE: {
        result = this.listSkuAwsRdsPaymentTypeFilter()
        break
      }
      case FilterTypeEnum.SKU_SERVICE_TYPE_BY_PROVIDER: {
        result = await this.listSkuServiceTypeByProvider(orgId)
        break
      }
      case FilterTypeEnum.ORG_PERSPECTIVE: {
        result = await this.listOrgPerspectives(orgId)
        break
      }
      case FilterTypeEnum.ENTITY_PERSPECTIVE: {
        result = await this.listEntityPerspectives(orgId)
        break
      }
      case FilterTypeEnum.ENTITY_PERSPECTIVE_OWNER: {
        result = await this.listEntityPerspectiveOwners(orgId)
        break
      }
      case FilterTypeEnum.ORG_PERSPECTIVE_OWNER: {
        result = await this.listOrganizationalPerspectiveOwners(orgId)
        break
      }
    }
    // Set data
    const typesNotCaching = [
      FilterTypeEnum.DEPARTMENT,
      FilterTypeEnum.TAG,
      FilterTypeEnum.BUDGET_OWNERS,
      FilterTypeEnum.BUDGET_PERSPECTIVE,
      FilterTypeEnum.BUDGET_TYPE,
      FilterTypeEnum.BUDGET_STATUS,
      FilterTypeEnum.BUDGET_PERIOD,
      FilterTypeEnum.PERSPECTIVE_OWNER,
      FilterTypeEnum.PERSPECTIVE_CATEGORY,
      FilterTypeEnum.INTEGRATION_PERSPECTIVE,
      FilterTypeEnum.COMBINED_REPORT_LOOKER_CATEGORY,
      FilterTypeEnum.COMBINED_REPORT_LOOKER_TYPE,
      FilterTypeEnum.INTEGRATION_ID,
      FilterTypeEnum.SP_TYPE,
      FilterTypeEnum.SP_STATUS,
      FilterTypeEnum.SP_INSTANCE_TYPE,
      FilterTypeEnum.ORG_PERSPECTIVE,
      FilterTypeEnum.ENTITY_PERSPECTIVE,
    ]

    if (canUseDefaultCache && !typesNotCaching.includes(filterType)) {
      await this.redisCacheService.set(filterKey, result, {
        ttl: DURATION._1_DAY_S,
      })
    }
    return result
  }

  private async listSkuAwsRegionFilter(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const query = Prisma.sql`
      SELECT DISTINCT
        rd."regionId"
      FROM
        cloud_provider_driver.resource_data AS rd
        INNER JOIN cloud_provider_driver.job_info AS ji ON rd."jobInfoId" = ji.id
        INNER JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        INNER JOIN cloud_provider_driver.resource_type AS rt ON rt."id" = ji."resourceTypeId"
        LEFT JOIN cloud_provider_driver.export_aws_ec2_types AS eaet ON rd.variant ->> 'InstanceType' = eaet."instanceType"
      WHERE
        rd."isDeleted" = FALSE
        AND i."orgId" = ${orgId}
        AND i.provider = 'AWS'
        AND i."isDeleted" = FALSE
        AND rt."label" = 'Instance'
      `

      const skuAwsRegionFilter = await this.prisma
        .$queryRaw<ResourceData[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return skuAwsRegionFilter.map((filter) => ({
        label: AwsRegionMapping[filter.regionId],
        value: filter.regionId,
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listSkuAzureRegionFilter(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const query = Prisma.sql`
      SELECT DISTINCT
        rd."regionId"
      FROM
        cloud_provider_driver.resource_data AS rd
        INNER JOIN cloud_provider_driver.job_info AS ji ON rd."jobInfoId" = ji.id
        INNER JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        INNER JOIN cloud_provider_driver.resource_type AS rt ON rt."id" = ji."resourceTypeId"
        LEFT JOIN cloud_provider_driver.export_azure_vm_types AS eazt
                  ON rd.variant -> 'vmHardwareInfo' ->> 'name' = eazt."vmName"
      WHERE
        rd."isDeleted" = FALSE
        AND i."orgId" = ${orgId}
        AND i.provider = 'AZURE'
        AND i."isDeleted" = FALSE
        AND rt."label" = 'Instance'
      `

      const skuAzureRegionFilter = await this.prisma
        .$queryRaw<ResourceData[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return skuAzureRegionFilter.map((filter) => ({
        label: AzureRegionMapping[filter.regionId],
        value: filter.regionId,
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listSkuGcpRegionFilter(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const query = Prisma.sql`
      SELECT DISTINCT
        rd."regionId"
      FROM
        cloud_provider_driver.resource_data AS rd
        INNER JOIN cloud_provider_driver.job_info AS ji ON rd."jobInfoId" = ji.id
        INNER JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        INNER JOIN cloud_provider_driver.resource_type AS rt ON rt."id" = ji."resourceTypeId"
        LEFT JOIN cloud_provider_driver.export_gcp_compute_types AS egcpt
			            ON regexp_replace(rd.variant->>'machineType', '^.+\/', '') = egcpt."instanceType"
      WHERE
        rd."isDeleted" = FALSE
        AND i."orgId" = ${orgId}
        AND i.provider = 'GCP'
        AND i."isDeleted" = FALSE
        AND rt."label" = 'Instance'
      `

      const skuGcpRegionFilter = await this.prisma
        .$queryRaw<ResourceData[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return skuGcpRegionFilter.map((filter) => ({
        label: GcpRegionMapping[filter.regionId],
        value: filter.regionId,
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private listSkuAzureTierFilter(): DataFilterType[] {
    return Object.entries(SkuTier).map(([key, value]) => ({
      label: key,
      value: value,
    }))
  }

  private listSkuTimeOptionFilter(): DataFilterType[] {
    return Object.entries(SkuTimeOption).map(([key, value]) => ({
      label: SkuTimeOptionLabel[key],
      value,
    }))
  }

  private listAzurePaymentTypeFilter(): DataFilterType[] {
    return AzureVmPaymentTypes.map((paymentType) => ({
      label: paymentType.DisplayName,
      value: paymentType.Name,
    }))
  }

  private listSkuAwsPaymentTypeFilter(): DataFilterType[] {
    return AwsEc2PaymentTypes.map((paymentType) => ({
      label: paymentType.DisplayName,
      value: paymentType.Name,
    }))
  }

  private listSkuAwsTenancyFilter(): DataFilterType[] {
    return Object.entries(SkuTenancy).map(([key, value]) => ({
      label: key,
      value: value,
    }))
  }

  private listSkuGcpPaymentTypeFilter(): DataFilterType[] {
    return GcpComputePaymentTypes.map((paymentType) => ({
      label: paymentType.DisplayName,
      value: paymentType.Name,
    }))
  }

  private listSkuAwsRdsDatabaseEngineFilter(): DataFilterType[] {
    return Object.entries(AwsRdsDatabaseEngine).map(([key, val]) => ({
      label: val.name,
      value: key,
    }))
  }

  private listSkuAwsRdsDeploymentOptionFilter(): DataFilterType[] {
    return Object.entries(AwsRdsDeploymentOption).map(([key, val]) => ({
      label: val.name,
      value: key,
    }))
  }

  private listSkuAwsRdsPaymentTypeFilter(): DataFilterType[] {
    const allowed = new Set([
      'Reserved1yrStandardNoUpfront',
      'Reserved1yrStandardPartialUpfront',
      'Reserved1yrStandardAllUpfront',
      'Reserved3yrStandardNoUpfront',
      'Reserved3yrStandardPartialUpfront',
      'Reserved3yrStandardAllUpfront',
      'OnDemand',
    ])
    return AwsEc2PaymentTypes.filter((p) => allowed.has(p.Name)).map((p) => ({
      label: p.DisplayName,
      value: p.Name,
    }))
  }

  private async listSkuServiceTypeByProvider(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const integrations = await this.prisma.integration.findMany({
        where: {
          orgId,
          isDeleted: false,
          status: 'ACTIVE',
        },
        select: {
          provider: true,
        },
        distinct: ['provider'],
      })

      const serviceTypes: DataFilterType[] = []

      for (const integration of integrations) {
        switch (integration.provider) {
          case 'AWS':
            serviceTypes.push(
              {
                label: 'EC2',
                value: 'EC2',
                variant: {
                  provider: 'AWS',
                },
              },
              {
                label: 'RDS',
                value: 'RDS',
                variant: {
                  provider: 'AWS',
                },
              },
            )
            break
          case 'AZURE':
            serviceTypes.push({
              label: 'Virtual Machine',
              value: 'VM',
              variant: {
                provider: 'AZURE',
              },
            })
            break
          case 'GCP':
            serviceTypes.push({
              label: 'Compute Engine',
              value: 'COMPUTE',
              variant: {
                provider: 'GCP',
              },
            })
            break
        }
      }

      return serviceTypes
    } catch (error) {
      this.logger.error(`Error listing SKU service types by provider: ${error}`)
      throw new InternalServerErrorException(
        error,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private listSkuAwsEc2OperatingSystemFilter(): DataFilterType[] {
    return Object.entries(AwsEc2OperatingSystems).map(([key, value]) => ({
      label: value.name,
      value: key,
    }))
  }

  private listSkuGcpComputeOperatingSystemFilter(): DataFilterType[] {
    return Object.entries(GcpComputeOperatingSystems).map(([key, value]) => ({
      label: value.name,
      value: key,
    }))
  }

  private listAzureVmRecommendationTypeFilter(): DataFilterType[] {
    return Object.entries(SkuVmRecommendationType).map(([key, value]) => ({
      label: SkuAzureVmRecommendationTypeLabel[key],
      value,
    }))
  }

  private async listProviderFilterByOrg(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      // Query cost monthly from materialized view
      const costMonthly = await this.prisma.$queryRaw<
        { cost: number; currency: string; provider: string }[]
      >(Prisma.sql`
        SELECT SUM(cost) as cost, currency, provider
        FROM cloud_provider_driver.cost_overtime_monthly
        WHERE "orgId" = ${orgId}
          AND date >= date_trunc('month', CURRENT_DATE)
          AND date <= CURRENT_DATE
        GROUP BY provider, currency
      `)

      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const preConditionClause = this.buildCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.PROVIDER,
      )
      const activeProviders = await this.prisma.connectSlaveDB().$queryRaw<
        { provider: string }[]
      >(Prisma.sql`
        SELECT DISTINCT i."provider" AS provider
        FROM cloud_provider_driver.resource_data rd
        LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        ${orgQuery.join}
        LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
        WHERE ${orgQuery.where}
          AND i."isDeleted" = FALSE
          AND ji."isDeleted" = FALSE
          AND rd."isDeleted" = FALSE
          ${preConditionClause}
      `)

      // Convert costs to USD and aggregate by provider
      const providerCosts: Record<string, number> = {}
      for (const costData of costMonthly) {
        const { cost, currency, provider } = costData
        const costInUSD = await this.currencyService.convertToUSD(
          cost,
          currency,
        )
        providerCosts[provider] = (providerCosts[provider] || 0) + costInUSD
      }

      // Sort providers by cost
      const sortedProviders = activeProviders
        .filter((item) => item.provider)
        .sort(
        (a, b) =>
          (providerCosts[b.provider] || 0) - (providerCosts[a.provider] || 0),
      )

      return ProviderDataFilterTransform(sortedProviders)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listContainerProviderFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const providerDistinct = await this.prisma.integration.findMany({
        distinct: ['provider'],
        where: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          jobInfo: {
            some: {
              resourceData: {
                some: {
                  isDeleted: false,
                  NOT: { container: null },
                },
              },
            },
          },
        },
      })

      return ProviderDataFilterTransform(providerDistinct)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendProductCustomerFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const query = Prisma.sql`
      SELECT
        p.id AS "value",
        p."name" AS "label"
      FROM
        platform_iam."Product" p
      WHERE
        p."isDeleted" = FALSE
        AND p."organizationId" = ${orgId}
      )`

      const productCustomerFilter = await this.prisma
        .connectSlaveDB()
        .$queryRaw<DataFilterType[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return productCustomerFilter || []
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendAccountFilterByOrg(
    orgId: number,
    preConditions: PreConditionFilter[],
  ): Promise<DataFilterType[]> {
    try {
      const orgScopeSql = this.getRecommendationOrgScopeSql(orgId)
      const recommendationFilterClause =
        this.buildRecommendationPreConditionClause(preConditions, [
          FilterTypeEnum.RECOMMENDATION_PROVIDER,
          FilterTypeEnum.RECOMMENDATION_REGION,
          FilterTypeEnum.RECOMMENDATION_TYPE,
          FilterTypeEnum.RECOMMENDATION_SERVICE,
        ])
      const query = Prisma.sql`
        SELECT DISTINCT
          account_name AS "label",
          account_name AS "value"
        FROM (
          SELECT
            COALESCE(
              NULLIF(r.variant->>'account_name', ''),
              NULLIF(r.variant->'evidence'->>'account_name', '')
            ) AS account_name
          FROM cloud_provider_driver.recommendation r
          LEFT JOIN cloud_provider_driver.job_info ji
            ON r."jobInfoId" = ji.id
          LEFT JOIN cloud_provider_driver.integration i
            ON ji."integrationId" = i.id
          WHERE
            r."isDeleted" = FALSE
            AND ${orgScopeSql}
            ${recommendationFilterClause}
        ) scoped
        WHERE account_name IS NOT NULL
        ORDER BY account_name
      `

      const accountFilter = await this.prisma
        .connectSlaveDB()
        .$queryRaw<DataFilterType[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return accountFilter || []
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendProviderFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const orgScopeSql = this.getRecommendationOrgScopeSql(orgId)
      const query = Prisma.sql`
        SELECT DISTINCT
          r.provider::text AS provider
        FROM cloud_provider_driver.recommendation r
        LEFT JOIN cloud_provider_driver.job_info ji
          ON r."jobInfoId" = ji.id
        LEFT JOIN cloud_provider_driver.integration i
          ON ji."integrationId" = i.id
        WHERE
          r."isDeleted" = FALSE
          AND ${orgScopeSql}
        ORDER BY r.provider::text
      `
      const providerDistinct = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Array<{ provider: string }>>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return ProviderDataFilterTransform(providerDistinct)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendRegionFilterByOrg(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const orgScopeSql = this.getRecommendationOrgScopeSql(orgId)
      const recommendationFilterClause =
        this.buildRecommendationPreConditionClause(preConditions, [
          FilterTypeEnum.RECOMMENDATION_PROVIDER,
          FilterTypeEnum.RECOMMENDATION_INTEGRATION_ID,
          FilterTypeEnum.RECOMMENDATION_TYPE,
          FilterTypeEnum.RECOMMENDATION_SERVICE,
        ])
      const query = Prisma.sql`
        SELECT DISTINCT
          region AS "label",
          region AS "value"
        FROM (
          SELECT
            COALESCE(
              NULLIF(r.variant->>'region', ''),
              NULLIF(r."regionId", '')
            ) AS region
          FROM cloud_provider_driver.recommendation r
          LEFT JOIN cloud_provider_driver.job_info ji
            ON r."jobInfoId" = ji.id
          LEFT JOIN cloud_provider_driver.integration i
            ON ji."integrationId" = i.id
          WHERE
            r."isDeleted" = FALSE
            AND ${orgScopeSql}
            ${recommendationFilterClause}
        ) scoped
        WHERE region IS NOT NULL
        ORDER BY region
      `
      const regionDistinct = await this.prisma
        .connectSlaveDB()
        .$queryRaw<DataFilterType[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return regionDistinct || []
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendationTypeFilterByOrg(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const orgScopeSql = this.getRecommendationOrgScopeSql(orgId)
      const recommendationFilterClause =
        this.buildRecommendationPreConditionClause(preConditions, [
          FilterTypeEnum.RECOMMENDATION_PROVIDER,
          FilterTypeEnum.RECOMMENDATION_INTEGRATION_ID,
          FilterTypeEnum.RECOMMENDATION_REGION,
          FilterTypeEnum.RECOMMENDATION_SERVICE,
        ])
      const query = Prisma.sql`
        SELECT DISTINCT
          r."subType" AS subtype
        FROM cloud_provider_driver.recommendation r
        LEFT JOIN cloud_provider_driver.job_info ji
          ON r."jobInfoId" = ji.id
        LEFT JOIN cloud_provider_driver.integration i
          ON ji."integrationId" = i.id
        WHERE
          r."isDeleted" = FALSE
          AND r."subType" IS NOT NULL
          AND r."subType" <> ''
          AND ${orgScopeSql}
          ${recommendationFilterClause}
        ORDER BY r."subType"
      `
      const typeDistinct = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Array<{ subtype: string }>>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return typeDistinct.map((row) => ({
        label: RECOMMENDATION_SUBTYPE_LABEL_MAPPING[row.subtype] || row.subtype,
        value: row.subtype,
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendationServiceFilterByOrg(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const orgScopeSql = this.getRecommendationOrgScopeSql(orgId)
      const recommendationFilterClause =
        this.buildRecommendationPreConditionClause(preConditions, [
          FilterTypeEnum.RECOMMENDATION_PROVIDER,
          FilterTypeEnum.RECOMMENDATION_INTEGRATION_ID,
          FilterTypeEnum.RECOMMENDATION_REGION,
          FilterTypeEnum.RECOMMENDATION_TYPE,
        ])
      const query = Prisma.sql`
        SELECT DISTINCT
          service AS "label",
          service AS "value"
        FROM (
          SELECT NULLIF(r.variant->>'service', '') AS service
          FROM cloud_provider_driver.recommendation r
          LEFT JOIN cloud_provider_driver.job_info ji
            ON r."jobInfoId" = ji.id
          LEFT JOIN cloud_provider_driver.integration i
            ON ji."integrationId" = i.id
          WHERE
            r."isDeleted" = FALSE
            AND ${orgScopeSql}
            ${recommendationFilterClause}
        ) scoped
        WHERE service IS NOT NULL
        ORDER BY service
      `
      const serviceDistinct = await this.prisma
        .connectSlaveDB()
        .$queryRaw<DataFilterType[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return serviceDistinct || []
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private getRecommendationOrgScopeSql(orgId: number): Prisma.Sql {
    const orgIdString = String(orgId)
    const variantOrgSql = Prisma.sql`
      (
        (r.variant->>'org_id') = ${orgIdString}
        OR (r.variant->>'tenant_id') = ${orgIdString}
        OR (r.variant->>'orgId') = ${orgIdString}
      )
    `
    return Prisma.sql`
      (
        (
          i."orgId" = ${orgId}
          AND i."isDeleted" = FALSE
          AND ji."isDeleted" = FALSE
        )
        OR ${variantOrgSql}
      )
    `
  }

  private collectPreConditionValues(rawValue: unknown, values: Set<string>): void {
    if (rawValue === null || rawValue === undefined) {
      return
    }

    if (Array.isArray(rawValue)) {
      rawValue.forEach((item) => this.collectPreConditionValues(item, values))
      return
    }

    if (typeof rawValue === 'object') {
      const record = rawValue as Record<string, unknown>
      if ('value' in record) {
        this.collectPreConditionValues(record.value, values)
      } else if ('id' in record) {
        this.collectPreConditionValues(record.id, values)
      }
      return
    }

    const normalized = String(rawValue).trim()
    if (normalized) {
      values.add(normalized)
    }
  }

  private getPreConditionValues(
    preConditions: PreConditionFilter[] = [],
    filterType: FilterTypeEnum,
  ): string[] {
    const values = new Set<string>()
    preConditions
      .filter((item) => item.filterType === filterType)
      .forEach((item) => this.collectPreConditionValues(item.value, values))
    return Array.from(values)
  }

  private mapResourceTypeFilterValuesToNames(values: string[]): string[] {
    return values
      .map((value) => ResourceTypeEnum[value] || value)
      .map((value) => String(value).trim())
      .filter(Boolean)
  }

  private buildCoreAssetPreConditionClause(
    preConditions: PreConditionFilter[] = [],
    currentFilterType?: FilterTypeEnum,
  ): Prisma.Sql {
    if (!preConditions?.length) {
      return Prisma.empty
    }

    const conditions: Prisma.Sql[] = []

    if (currentFilterType !== FilterTypeEnum.PROVIDER) {
      const providers = [
        ...this.getPreConditionValues(preConditions, FilterTypeEnum.PROVIDER),
        ...this.getPreConditionValues(
          preConditions,
          FilterTypeEnum.CONTAINER_PROVIDER,
        ),
      ]
      const uniqueProviders = Array.from(new Set(providers))
      if (uniqueProviders.length) {
        conditions.push(
          Prisma.sql`i."provider"::text IN (${Prisma.join(uniqueProviders)})`,
        )
      }
    }

    if (currentFilterType !== FilterTypeEnum.INTEGRATION_ID) {
      const integrationIds = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.INTEGRATION_ID,
      )
        .map((value) => Number(value))
        .filter((value) => Number.isFinite(value))
        .map((value) => Math.trunc(value))
      const uniqueIntegrationIds = Array.from(new Set(integrationIds))
      if (uniqueIntegrationIds.length) {
        conditions.push(
          Prisma.sql`i.id IN (${Prisma.join(uniqueIntegrationIds)})`,
        )
      }
    }

    if (currentFilterType !== FilterTypeEnum.REGION) {
      const regions = this.getPreConditionValues(preConditions, FilterTypeEnum.REGION)
      if (regions.length) {
        conditions.push(
          Prisma.sql`rd."regionId" IN (${Prisma.join(Array.from(new Set(regions)))})`,
        )
      }
    }

    if (currentFilterType !== FilterTypeEnum.AZ) {
      const azValues = this.getPreConditionValues(preConditions, FilterTypeEnum.AZ)
      if (azValues.length) {
        conditions.push(
          Prisma.sql`rd."zoneId" IN (${Prisma.join(Array.from(new Set(azValues)))})`,
        )
      }
    }

    if (currentFilterType !== FilterTypeEnum.RESOURCE_TYPE) {
      const resourceTypes = this.mapResourceTypeFilterValuesToNames(
        this.getPreConditionValues(preConditions, FilterTypeEnum.RESOURCE_TYPE),
      )
      if (resourceTypes.length) {
        conditions.push(
          Prisma.sql`rt.name IN (${Prisma.join(Array.from(new Set(resourceTypes)))})`,
        )
      }
    }

    if (currentFilterType !== FilterTypeEnum.RESOURCE_STATE) {
      const states = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.RESOURCE_STATE,
      )
      if (states.length) {
        conditions.push(
          Prisma.sql`rd."resourceState"::text IN (${Prisma.join(
            Array.from(new Set(states)),
          )})`,
        )
      }
    }

    if (currentFilterType !== FilterTypeEnum.TAG) {
      const tagIds = this.getPreConditionValues(preConditions, FilterTypeEnum.TAG)
        .map((value) => Number(value))
        .filter((value) => Number.isFinite(value))
        .map((value) => Math.trunc(value))
      const uniqueTagIds = Array.from(new Set(tagIds))
      if (uniqueTagIds.length) {
        conditions.push(Prisma.sql`
          EXISTS (
            SELECT 1
            FROM cloud_provider_driver.tag_mapping tm_pre
            WHERE tm_pre."resourceDataId" = rd.id
              AND tm_pre."tagId" IN (${Prisma.join(uniqueTagIds)})
          )
        `)
      }
    }

    if (!conditions.length) {
      return Prisma.empty
    }

    return Prisma.sql`AND ${Prisma.join(conditions, ' AND ')}`
  }

  private buildRecommendationPreConditionClause(
    preConditions: PreConditionFilter[] = [],
    allowedFilterTypes: FilterTypeEnum[] = [],
  ): Prisma.Sql {
    const conditions: Prisma.Sql[] = []

    if (allowedFilterTypes.includes(FilterTypeEnum.RECOMMENDATION_PROVIDER)) {
      const providers = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.RECOMMENDATION_PROVIDER,
      )
      if (providers.length) {
        conditions.push(
          Prisma.sql`r.provider::text IN (${Prisma.join(providers)})`,
        )
      }
    }

    if (allowedFilterTypes.includes(FilterTypeEnum.RECOMMENDATION_INTEGRATION_ID)) {
      const accountNames = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.RECOMMENDATION_INTEGRATION_ID,
      )
      if (accountNames.length) {
        conditions.push(Prisma.sql`
          COALESCE(
            NULLIF(r.variant->>'account_name', ''),
            NULLIF(r.variant->'evidence'->>'account_name', '')
          ) IN (${Prisma.join(accountNames)})
        `)
      }
    }

    if (allowedFilterTypes.includes(FilterTypeEnum.RECOMMENDATION_REGION)) {
      const regions = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.RECOMMENDATION_REGION,
      )
      if (regions.length) {
        conditions.push(Prisma.sql`
          COALESCE(
            NULLIF(r.variant->>'region', ''),
            NULLIF(r."regionId", '')
          ) IN (${Prisma.join(regions)})
        `)
      }
    }

    if (allowedFilterTypes.includes(FilterTypeEnum.RECOMMENDATION_TYPE)) {
      const recommendationTypes = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.RECOMMENDATION_TYPE,
      )
      if (recommendationTypes.length) {
        conditions.push(
          Prisma.sql`NULLIF(r."subType", '') IN (${Prisma.join(
            recommendationTypes,
          )})`,
        )
      }
    }

    if (allowedFilterTypes.includes(FilterTypeEnum.RECOMMENDATION_SERVICE)) {
      const services = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.RECOMMENDATION_SERVICE,
      )
      if (services.length) {
        conditions.push(
          Prisma.sql`NULLIF(r.variant->>'service', '') IN (${Prisma.join(
            services,
          )})`,
        )
      }
    }

    if (!conditions.length) {
      return Prisma.empty
    }
    return Prisma.sql`AND ${Prisma.join(conditions, ' AND ')}`
  }

  private buildTagFilterCacheKey(
    orgId: number,
    query?: DataFilterQueryDto,
    preConditions: PreConditionFilter[] = [],
    perspectiveId?: number,
  ): string {
    const normalizedPreConditions = preConditions
      .map((item) => ({
        filterType: item.filterType,
        values: (() => {
          const set = new Set<string>()
          this.collectPreConditionValues(item.value, set)
          return Array.from(set).sort()
        })(),
      }))
      .sort((a, b) => a.filterType.localeCompare(b.filterType))

    const payload = JSON.stringify({
      orgId,
      filterType: FilterTypeEnum.TAG,
      perspectiveId: perspectiveId ?? null,
      query: query ?? null,
      preConditions: normalizedPreConditions,
    })
    const digest = createHash('sha1').update(payload).digest('hex')
    return `data-filter-tag-${orgId}-${digest}`
  }

  private escapeClickhouseLiteral(value: string): string {
    return String(value).replace(/'/g, "''")
  }

  private getClickhouseTableName(orgId: number, suffix: string): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `${Math.trunc(normalizedOrgId)}_${suffix}`
  }

  private async clickhouseTableExists(
    database: string,
    table: string,
  ): Promise<boolean> {
    const query = `
      SELECT 1 AS "exists"
      FROM system.tables
      WHERE database = '${this.escapeClickhouseLiteral(database)}'
        AND name = '${this.escapeClickhouseLiteral(table)}'
      LIMIT 1
    `
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      { max_execution_time: 60 },
    )) as Array<{ exists: number }>

    return rows.length > 0
  }

  private async getInventoryTableByOrgId(orgId: number): Promise<string | null> {
    const inventoryName = this.getClickhouseTableName(orgId, 'inventory')
    const exists = await this.clickhouseTableExists('analytics', inventoryName)

    if (!exists) {
      return null
    }
    return `analytics.${inventoryName}`
  }

  private normalizeInventoryRegionId(
    regionId: string | null | undefined,
    provider?: string,
  ): string {
    const raw = String(regionId || '').trim()
    if (!raw) {
      return 'rest'
    }

    const normalized = raw.toLowerCase()
    const providerKey = String(provider || '').toUpperCase()
    if (providerKey === CloudProvider.AZURE) {
      return normalized.replace(/[\s-]+/g, '')
    }
    return normalized
  }

  private getInventoryRegionMappingIndex(): Map<
    string,
    Map<string, { region: string; city: string }>
  > {
    if (this.inventoryRegionMappingIndexCache) {
      return this.inventoryRegionMappingIndexCache
    }

    const index = new Map<string, Map<string, { region: string; city: string }>>()
    regionMappings.forEach((item) => {
      const provider = String(item.Provider || '').toUpperCase()
      if (!provider) {
        return
      }
      const regionId = this.normalizeInventoryRegionId(String(item.ID), provider)
      const providerMap = index.get(provider) ?? new Map()
      providerMap.set(regionId, {
        region: item.Region,
        city: item.City,
      })
      index.set(provider, providerMap)
    })

    this.inventoryRegionMappingIndexCache = index
    return index
  }

  private getInventoryResourceTypeLabelMap(): Map<string, string> {
    if (this.inventoryResourceTypeLabelCache) {
      return this.inventoryResourceTypeLabelCache
    }

    const map = new Map<string, string>()
    DataSeed.resourceTypes.forEach((item) => {
      const key = Object.entries(ResourceTypeEnum).find(
        ([, enumValue]) => enumValue === item.name,
      )?.[0]
      if (key) {
        map.set(key, item.label)
      }
    })

    this.inventoryResourceTypeLabelCache = map
    return map
  }

  private getInventoryResourceTypeLabel(resourceTypeKey: string): string {
    return (
      this.getInventoryResourceTypeLabelMap().get(resourceTypeKey) ||
      resourceTypeKey
        .toLowerCase()
        .split('_')
        .map((part) => StringUtils.capitalize(part))
        .join(' ')
    )
  }

  private getInventoryResourceTypeExpr(alias = 'inv'): string {
    return `coalesce(${alias}.serviceType, ${alias}.service)`
  }

  private getInventoryZoneExpr(alias = 'inv'): string {
    return `
      coalesce(
        nullIf(JSONExtractString(${alias}.metadata, 'AvailabilityZone'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'availabilityZone'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'AvailabilityZoneId'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'zoneId'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'zone'), ''),
        if(length(JSONExtract(${alias}.metadata, 'zones', 'Array(String)')) > 0, arrayElement(JSONExtract(${alias}.metadata, 'zones', 'Array(String)'), 1), ''),
        if(match(JSONExtractString(${alias}.metadata, 'location'), '^[a-z]+-[a-z0-9]+-[a-z]$'), JSONExtractString(${alias}.metadata, 'location'), '')
      )
    `
  }

  private getInventoryResourceStateExpr(alias = 'inv'): string {
    const rawResourceStateExpr = `
      coalesce(
        nullIf(JSONExtractString(${alias}.metadata, 'State'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'state'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'Status'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'status'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'provisioning_state'), ''),
        nullIf(JSONExtractString(${alias}.metadata, 'StateValue'), ''),
        'UNKNOWN'
      )
    `
    const extractedResourceStateExpr = `
      coalesce(
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'Name'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'name'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'State'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'state'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'Status'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'status'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'Code'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'code'), ''),
        ${rawResourceStateExpr}
      )
    `
    const normalizedResourceStateExpr = `
      upper(replaceRegexpAll(${extractedResourceStateExpr}, '[\\\\s-]+', '_'))
    `

    return `
      multiIf(
        ${normalizedResourceStateExpr} = '0', 'PENDING',
        ${normalizedResourceStateExpr} = '16', 'RUNNING',
        ${normalizedResourceStateExpr} = '32', 'PROCESSING',
        ${normalizedResourceStateExpr} = '48', 'DELETED',
        ${normalizedResourceStateExpr} = '64', 'STOPPING',
        ${normalizedResourceStateExpr} = '80', 'STOPPED',
        ${normalizedResourceStateExpr} IN ('ACTIVE', 'AVAILABLE', 'COMPLETED', 'IN_USE', 'INUSE'), 'RUNNING',
        ${normalizedResourceStateExpr} IN ('STARTING', 'CREATING', 'PROVISIONING', 'DEPLOYING'), 'PENDING',
        ${normalizedResourceStateExpr} = 'TERMINATED', 'DELETED',
        ${normalizedResourceStateExpr} IN ('TERMINATING', 'SHUTTING_DOWN', 'SHUTTINGDOWN', 'DELETING'), 'PROCESSING',
        ${normalizedResourceStateExpr} IN ('FAILED', 'ERROR'), 'FAILED',
        ${normalizedResourceStateExpr} = 'UNKNOWN', 'UNKNOWN',
        ${normalizedResourceStateExpr}
      )
    `
  }

  private normalizeResourceTypeFilterValue(value: string): string {
    const normalized = String(value || '').trim()
    if (!normalized) {
      return ''
    }

    const upperValue = normalized.toUpperCase()
    if (ResourceTypeEnum[upperValue]) {
      return upperValue
    }

    const matchedEnum = Object.entries(ResourceTypeEnum).find(
      ([, enumValue]) => String(enumValue).toUpperCase() === upperValue,
    )
    if (matchedEnum) {
      return matchedEnum[0]
    }
    return upperValue
  }

  private mapResourceTypeFilterToInventoryServiceTypes(
    resourceTypeKey: string,
  ): string[] {
    switch (resourceTypeKey) {
      case 'CE_INSTANCE':
        return [
          'COMPUTE',
          'VIRTUAL_MACHINE',
          'VM',
          'INSTANCE',
          'COMPUTE_INSTANCE',
        ]
      case 'CE_HOST':
        return ['CONTAINER', 'COMPUTE', 'VIRTUAL_MACHINE', 'VM']
      case 'CE_VOLUME':
        return ['BLOCK_STORAGE', 'VOLUME']
      case 'CE_SNAPSHOT':
        return ['SNAPSHOT']
      case 'CE_LOAD_BALANCER':
      case 'CE_LOAD_BALANCER_APPLICATION':
      case 'CE_LOAD_BALANCER_NETWORK':
      case 'CE_LOAD_BALANCER_ELASTIC_IP':
      case 'CE_LOAD_BALANCER_TARGET_GROUP':
        return ['LOAD_BALANCER', 'APPLICATION_GATEWAY']
      case 'CE_NETWORK':
      case 'CE_NETWORK_INTERFACE':
        return [
          'NETWORK',
          'VIRTUAL_NETWORK',
          'SECURITY_GROUP',
          'NAT_GATEWAY',
          'IP_ADDRESS',
          'FIREWALL',
          'DNS_ZONE',
          'FRONT_DOOR',
        ]
      case 'CE_ELASTIC_IP':
        return ['IP_ADDRESS', 'ELASTIC_IP', 'PUBLIC_IP', 'EIP']
      case 'CE_APPLICATION':
        return ['SERVERLESS', 'SERVERLESS_FUNCTION', 'FUNCTION']
      case 'DB_RDS':
      case 'DB_RDS_INSTANCE':
      case 'DB_POSTGRESQL':
      case 'DB_MYSQL':
      case 'DB_MARIADB':
        return ['DATABASE', 'RELATIONAL_DB', 'RDS']
      case 'DB_DYNAMODB_TABLE':
        return ['NOSQL_DB', 'DYNAMODB', 'NOSQL']
      case 'OBJECT_BUCKET':
      case 'STORAGE_OBJECT':
        return ['OBJECT_STORAGE', 'STORAGE', 'BUCKET']
      default:
        return []
    }
  }

  private mapResourceTypeValuesToInventoryServiceTypes(values: string[]): string[] {
    const mappedServiceTypes = new Set<string>()

    values.forEach((value) => {
      const normalized = this.normalizeResourceTypeFilterValue(value)
      if (!normalized) {
        return
      }
      const mapped = this.mapResourceTypeFilterToInventoryServiceTypes(normalized)
      if (mapped.length) {
        mapped.forEach((item) => mappedServiceTypes.add(item.toUpperCase()))
      } else {
        mappedServiceTypes.add(normalized.toUpperCase())
      }
    })

    return Array.from(mappedServiceTypes)
  }

  private mapInventoryServiceTypeToResourceTypeKey(
    serviceType: string,
  ): string | null {
    const normalized = String(serviceType || '').trim().toUpperCase()
    if (!normalized) {
      return null
    }

    if (
      ['COMPUTE', 'VIRTUAL_MACHINE', 'VM', 'INSTANCE', 'COMPUTE_INSTANCE'].includes(
        normalized,
      )
    ) {
      return 'CE_INSTANCE'
    }
    if (['CONTAINER'].includes(normalized)) {
      return 'CE_HOST'
    }
    if (['BLOCK_STORAGE', 'VOLUME'].includes(normalized)) {
      return 'CE_VOLUME'
    }
    if (['SNAPSHOT'].includes(normalized)) {
      return 'CE_SNAPSHOT'
    }
    if (['LOAD_BALANCER', 'APPLICATION_GATEWAY'].includes(normalized)) {
      return 'CE_LOAD_BALANCER'
    }
    if (['IP_ADDRESS', 'ELASTIC_IP', 'PUBLIC_IP', 'EIP'].includes(normalized)) {
      return 'CE_ELASTIC_IP'
    }
    if (
      [
        'NETWORK',
        'VIRTUAL_NETWORK',
        'SECURITY_GROUP',
        'NAT_GATEWAY',
        'FIREWALL',
        'DNS_ZONE',
        'FRONT_DOOR',
      ].includes(normalized)
    ) {
      return 'CE_NETWORK'
    }
    if (['SERVERLESS', 'SERVERLESS_FUNCTION', 'FUNCTION'].includes(normalized)) {
      return 'CE_APPLICATION'
    }
    if (['DATABASE', 'RELATIONAL_DB', 'RDS'].includes(normalized)) {
      return 'DB_RDS'
    }
    if (['NOSQL_DB', 'DYNAMODB', 'NOSQL'].includes(normalized)) {
      return 'DB_DYNAMODB_TABLE'
    }
    if (['OBJECT_STORAGE', 'STORAGE', 'BUCKET'].includes(normalized)) {
      return 'OBJECT_BUCKET'
    }
    return null
  }

  private buildInventoryTagHashCondition(
    tagIds: number[],
    alias = 'inv',
  ): string {
    const normalizedTagIds = Array.from(
      new Set(
        tagIds
          .filter((value) => Number.isFinite(value))
          .map((value) => Math.trunc(value)),
      ),
    )

    if (!normalizedTagIds.length) {
      return ''
    }

    return `(
      isValidJSON(${alias}.tags)
      AND arrayExists(
        tagKey -> has(
          [${normalizedTagIds.join(',')}],
          toInt32(cityHash64(tagKey, JSONExtractString(${alias}.tags, tagKey)) % 2147483647)
        ),
        JSONExtractKeys(${alias}.tags)
      )
    )`
  }

  private buildInventoryCoreAssetPreConditionClause(
    preConditions: PreConditionFilter[] = [],
    currentFilterType?: FilterTypeEnum,
  ): string {
    if (!preConditions.length) {
      return ''
    }

    const conditions: string[] = []
    const zoneExpr = this.getInventoryZoneExpr('inv')
    const resourceStateExpr = this.getInventoryResourceStateExpr('inv')
    const resourceTypeExpr = this.getInventoryResourceTypeExpr('inv')

    if (currentFilterType !== FilterTypeEnum.PROVIDER) {
      const providers = Array.from(
        new Set([
          ...this.getPreConditionValues(preConditions, FilterTypeEnum.PROVIDER),
          ...this.getPreConditionValues(
            preConditions,
            FilterTypeEnum.CONTAINER_PROVIDER,
          ),
        ]),
      ).filter(Boolean)

      if (providers.length) {
        const providerValues = providers
          .map((provider) => `'${this.escapeClickhouseLiteral(provider)}'`)
          .join(',')
        conditions.push(`inv.provider IN (${providerValues})`)
      }
    }

    if (currentFilterType !== FilterTypeEnum.INTEGRATION_ID) {
      const integrationIds = Array.from(
        new Set(this.getPreConditionValues(preConditions, FilterTypeEnum.INTEGRATION_ID)),
      ).filter(Boolean)

      if (integrationIds.length) {
        const integrationValues = integrationIds
          .map((integrationId) => `'${this.escapeClickhouseLiteral(integrationId)}'`)
          .join(',')
        conditions.push(`inv.integrationId IN (${integrationValues})`)
      }
    }

    if (currentFilterType !== FilterTypeEnum.REGION) {
      const regions = Array.from(
        new Set(this.getPreConditionValues(preConditions, FilterTypeEnum.REGION)),
      ).filter(Boolean)

      if (regions.length) {
        const regionValues = regions
          .map((region) => `'${this.escapeClickhouseLiteral(region)}'`)
          .join(',')
        conditions.push(`inv.region IN (${regionValues})`)
      }
    }

    if (currentFilterType !== FilterTypeEnum.AZ) {
      const azValues = Array.from(
        new Set(this.getPreConditionValues(preConditions, FilterTypeEnum.AZ)),
      ).filter(Boolean)

      if (azValues.length) {
        const zoneValues = azValues
          .map((zone) => `'${this.escapeClickhouseLiteral(zone)}'`)
          .join(',')
        conditions.push(`${zoneExpr} IN (${zoneValues})`)
      }
    }

    if (currentFilterType !== FilterTypeEnum.RESOURCE_TYPE) {
      const resourceTypes = this.mapResourceTypeValuesToInventoryServiceTypes(
        this.getPreConditionValues(preConditions, FilterTypeEnum.RESOURCE_TYPE),
      )

      if (resourceTypes.length) {
        const resourceTypeValues = resourceTypes
          .map((type) => `'${this.escapeClickhouseLiteral(type)}'`)
          .join(',')
        conditions.push(
          `(upper(inv.serviceType) IN (${resourceTypeValues}) OR upper(${resourceTypeExpr}) IN (${resourceTypeValues}))`,
        )
      }
    }

    if (currentFilterType !== FilterTypeEnum.RESOURCE_STATE) {
      const states = Array.from(
        new Set(
          this.getPreConditionValues(preConditions, FilterTypeEnum.RESOURCE_STATE)
            .map((state) => String(state).trim().toUpperCase())
            .filter(Boolean),
        ),
      )
      if (states.length) {
        const stateValues = states
          .map((state) => `'${this.escapeClickhouseLiteral(state)}'`)
          .join(',')
        conditions.push(`${resourceStateExpr} IN (${stateValues})`)
      }
    }

    if (currentFilterType !== FilterTypeEnum.TAG) {
      const tagIds = this.getPreConditionValues(preConditions, FilterTypeEnum.TAG)
        .map((value) => Number(value))
        .filter((value) => Number.isFinite(value))
        .map((value) => Math.trunc(value))

      const tagCondition = this.buildInventoryTagHashCondition(tagIds, 'inv')
      if (tagCondition) {
        conditions.push(tagCondition)
      }
    }

    return conditions.length ? `AND ${conditions.join(' AND ')}` : ''
  }

  private async listProviderFilterByOrgFromInventory(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const inventoryTable = await this.getInventoryTableByOrgId(orgId)
      if (!inventoryTable) {
        return []
      }

      const preConditionClause = this.buildInventoryCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.PROVIDER,
      )
      const query = `
        SELECT
          inv.provider AS provider,
          uniqExact(inv.cloudId) AS "assetCount"
        FROM ${inventoryTable} inv
        WHERE nullIf(inv.provider, '') IS NOT NULL
          ${preConditionClause}
        GROUP BY inv.provider
        ORDER BY "assetCount" DESC, provider ASC
      `
      const providers = (await this.clickhouseService.query(
        query,
        undefined,
        { max_execution_time: 60 },
      )) as Array<{ provider: string }>

      return ProviderDataFilterTransform(
        providers.filter((item) => Boolean(item.provider)),
      )
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRegionFilterByOrgFromInventory(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const inventoryTable = await this.getInventoryTableByOrgId(orgId)
      if (!inventoryTable) {
        return []
      }

      const preConditionClause = this.buildInventoryCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.REGION,
      )
      const query = `
        SELECT
          inv.provider AS provider,
          inv.region AS regionId
        FROM ${inventoryTable} inv
        WHERE nullIf(inv.region, '') IS NOT NULL
          ${preConditionClause}
        GROUP BY inv.provider, inv.region
      `
      const regions = (await this.clickhouseService.query(
        query,
        undefined,
        { max_execution_time: 60 },
      )) as Array<{ provider: string; regionId: string }>

      const regionMappingIndex = this.getInventoryRegionMappingIndex()
      const groupedRegions = new Map<string, Set<string>>()

      regions.forEach((item) => {
        const regionId = String(item.regionId || '').trim()
        if (!regionId) {
          return
        }
        const provider = String(item.provider || '').toUpperCase()
        const normalizedRegionId = this.normalizeInventoryRegionId(
          regionId,
          provider,
        )
        const mappedRegion =
          regionMappingIndex.get(provider)?.get(normalizedRegionId) || null
        const label = mappedRegion
          ? `${mappedRegion.region} - ${mappedRegion.city}`
          : regionId
        const valueSet = groupedRegions.get(label) ?? new Set<string>()
        valueSet.add(regionId)
        groupedRegions.set(label, valueSet)
      })

      return Array.from(groupedRegions.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([label, value]) => ({
          label,
          value: Array.from(value).sort(),
        }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listAZFilterByOrgFromInventory(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const inventoryTable = await this.getInventoryTableByOrgId(orgId)
      if (!inventoryTable) {
        return []
      }

      const zoneExpr = this.getInventoryZoneExpr('inv')
      const preConditionClause = this.buildInventoryCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.AZ,
      )
      const query = `
        SELECT DISTINCT ${zoneExpr} AS zoneId
        FROM ${inventoryTable} inv
        WHERE nullIf(${zoneExpr}, '') IS NOT NULL
          ${preConditionClause}
        ORDER BY zoneId
      `
      const azDistinct = (await this.clickhouseService.query(
        query,
        undefined,
        { max_execution_time: 60 },
      )) as Array<{ zoneId: string }>

      return azDistinct.map((item) => ({
        label: item.zoneId,
        value: item.zoneId,
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listResourceTypeFilterByOrgFromInventory(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const inventoryTable = await this.getInventoryTableByOrgId(orgId)
      if (!inventoryTable) {
        return []
      }

      const resourceTypeExpr = this.getInventoryResourceTypeExpr('inv')
      const preConditionClause = this.buildInventoryCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.RESOURCE_TYPE,
      )
      const query = `
        SELECT DISTINCT upper(${resourceTypeExpr}) AS serviceType
        FROM ${inventoryTable} inv
        WHERE nullIf(${resourceTypeExpr}, '') IS NOT NULL
          ${preConditionClause}
      `
      const types = (await this.clickhouseService.query(
        query,
        undefined,
        { max_execution_time: 60 },
      )) as Array<{ serviceType: string }>

      const mappedTypes = new Set<string>()
      types.forEach((item) => {
        const resourceTypeKey = this.mapInventoryServiceTypeToResourceTypeKey(
          item.serviceType,
        )
        if (resourceTypeKey) {
          mappedTypes.add(resourceTypeKey)
        }
      })

      return Array.from(mappedTypes)
        .sort((a, b) =>
          this.getInventoryResourceTypeLabel(a).localeCompare(
            this.getInventoryResourceTypeLabel(b),
          ),
        )
        .map((resourceTypeKey) => ({
          label: this.getInventoryResourceTypeLabel(resourceTypeKey),
          value: resourceTypeKey,
        }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listResourceStateFilterByOrgFromInventory(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const inventoryTable = await this.getInventoryTableByOrgId(orgId)
      if (!inventoryTable) {
        return []
      }

      const resourceStateExpr = this.getInventoryResourceStateExpr('inv')
      const preConditionClause = this.buildInventoryCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.RESOURCE_STATE,
      )
      const query = `
        SELECT DISTINCT ${resourceStateExpr} AS resourceState
        FROM ${inventoryTable} inv
        WHERE nullIf(${resourceStateExpr}, '') IS NOT NULL
          ${preConditionClause}
        ORDER BY resourceState
      `
      const states = (await this.clickhouseService.query(
        query,
        undefined,
        { max_execution_time: 60 },
      )) as Array<{ resourceState: string }>

      const allowedStates = new Set<string>(Object.values(ResourceDataState))

      return states
        .map((item) => String(item.resourceState || '').trim().toUpperCase())
        .filter((resourceState) => allowedStates.has(resourceState))
        .filter((resourceState, index, array) => array.indexOf(resourceState) === index)
        .map((resourceState) => ({
          label: StringUtils.capitalize(resourceState.toLowerCase()),
          value: resourceState,
        }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listTagFilterByOrgFromInventory(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
    query?: DataFilterQueryDto,
  ): Promise<DataFilterType[]> {
    try {
      const inventoryTable = await this.getInventoryTableByOrgId(orgId)
      if (!inventoryTable) {
        return []
      }

      const preConditionClause = this.buildInventoryCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.TAG,
      )
      const excludedTagKeys = Object.values(CloudverseTagKeyEnum)
        .map((key) => `'${this.escapeClickhouseLiteral(String(key))}'`)
        .join(',')
      const searchValue = String(query?.searchValue || '').trim()
      const searchClause = searchValue
        ? `AND (
            lower(tag.1) LIKE '%${this.escapeClickhouseLiteral(searchValue.toLowerCase())}%'
            OR lower(tag.2) LIKE '%${this.escapeClickhouseLiteral(searchValue.toLowerCase())}%'
          )`
        : ''
      const querySql = `
        SELECT
          tag.1 AS "key",
          tag.2 AS "value",
          toInt32(cityHash64(tag.1, tag.2) % 2147483647) AS id
        FROM ${inventoryTable} inv
        ARRAY JOIN JSONExtractKeysAndValues(inv.tags, 'String') AS tag
        WHERE isValidJSON(inv.tags)
          AND nullIf(tag.1, '') IS NOT NULL
          AND tag.1 NOT IN (${excludedTagKeys})
          ${searchClause}
          ${preConditionClause}
        GROUP BY tag.1, tag.2, id
        ORDER BY "key" ASC, "value" ASC
      `
      const tags = (await this.clickhouseService.query(
        querySql,
        undefined,
        { max_execution_time: 60 },
      )) as Array<{
        id: number
        key: string
        value: string
      }>

      return TagDataFilterTransform(tags)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listIntegrationFilterByOrgFromInventory(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const inventoryTable = await this.getInventoryTableByOrgId(orgId)
      if (!inventoryTable) {
        return []
      }

      const preConditionClause = this.buildInventoryCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.INTEGRATION_ID,
      )
      const query = `
        SELECT
          inv.integrationId AS integrationId,
          any(inv.provider) AS provider,
          uniqExact(inv.cloudId) AS "assetCount"
        FROM ${inventoryTable} inv
        WHERE nullIf(inv.integrationId, '') IS NOT NULL
          ${preConditionClause}
        GROUP BY inv.integrationId
        ORDER BY "assetCount" DESC, integrationId ASC
      `
      const integrations = (await this.clickhouseService.query(
        query,
        undefined,
        { max_execution_time: 60 },
      )) as Array<{
        integrationId: string
        provider: string
      }>

      const integrationIds = Array.from(
        new Set(
          integrations
            .map((item) => Number(item.integrationId))
            .filter((id) => Number.isFinite(id))
            .map((id) => Math.trunc(id)),
        ),
      )

      const integrationMetaById = new Map<
        number,
        { name?: string; provider?: string }
      >()

      if (integrationIds.length) {
        const integrationRows = await this.prisma.integration.findMany({
          where: {
            id: { in: integrationIds },
            isDeleted: false,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
          select: {
            id: true,
            name: true,
            provider: true,
          },
        })

        integrationRows.forEach((row) => {
          integrationMetaById.set(row.id, {
            name: row.name || undefined,
            provider: row.provider || undefined,
          })
        })
      }

      return integrations
        .map((item) => {
          const integrationIdRaw = String(item.integrationId || '').trim()
          if (!integrationIdRaw) {
            return null
          }
          const integrationIdAsNumber = Number(integrationIdRaw)
          const integrationMeta = Number.isFinite(integrationIdAsNumber)
            ? integrationMetaById.get(Math.trunc(integrationIdAsNumber))
            : undefined
          return {
            label: integrationMeta?.name || integrationIdRaw,
            value: Number.isFinite(integrationIdAsNumber)
              ? Math.trunc(integrationIdAsNumber)
              : integrationIdRaw,
            variant: {
              provider: integrationMeta?.provider || item.provider,
            },
          }
        })
        .filter(Boolean)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendPriorityFilterByOrg(
    orgId: number,
    newQuery: any[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const priorityDistinct = await this.prisma.recommendation.findMany({
        distinct: ['priority'],
        where: {
          AND: [
            {
              isDeleted: false,
              jobInfo: {
                integration: {
                  isDeleted: { equals: false },
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                },
              },
            },
            ...newQuery,
          ],
        },
        select: {
          priority: true,
        },
      })

      return priorityDistinct
        .map((p) => ({
          label: StringUtils.capitalize(p.priority),
          value: p.priority,
        }))
        .filter((p) => p.value)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRegionFilterByOrg(
    orgId: number,
    newQuery: any[] = [],
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const providerValues = this.getPreConditionValues(
        preConditions,
        FilterTypeEnum.PROVIDER,
      )

      if (!isEmpty(newQuery)) {
        const regionDistinct = await this.prisma
          .withExtension()
          .resourceData.findMany({
            distinct: ['regionId'],
            where: {
              AND: [
                {
                  isDeleted: false,
                  jobInfo: {
                    isDeleted: false,
                    integration: {
                      provider: providerValues.length
                        ? {
                            in: providerValues,
                          }
                        : undefined,
                      isDeleted: { equals: false },
                      ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                    },
                  },
                },
                ...newQuery,
              ],
            },
            select: {
              region: true,
            },
          })

        return RegionDataFilterTransform(
          regionDistinct.filter((i) => i.region).map((i) => i.region),
        )
      }

      const preConditionClause = this.buildCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.REGION,
      )

      // TODO: with the large data, need improve by count records then chunk data from 1,000 - 10,000 and using promise.all for improve performance
      // Should colab with devops for check-ing CPU, RAM and prevent bottleneck.

      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const query = Prisma.sql`
      SELECT DISTINCT rm.*
      FROM cloud_provider_driver.resource_data rd
      LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
      ${orgQuery.join}
      LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
      LEFT JOIN cloud_provider_driver.region_mapping rm ON rd."regionId" = rm."regionId"
      WHERE ${orgQuery.where}
        AND i."isDeleted" = false
        AND ji."isDeleted" = false
        AND rd."isDeleted" = false
        ${preConditionClause}
      `

      const regionDistinct: RegionMapping[] = await this.prisma
        .connectSlaveDB()
        .$queryRaw(query)

      return RegionDataFilterTransform(
        regionDistinct.filter((x) => x.regionId !== null),
      )
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async syncLineItemRegionFilter(
    orgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider'],
      where: {
        orgId,
        id: !integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      const { provider } = integration
      // Skip syncing region if provider still not supported
      if (!COST_AND_USAGE_TABLE_MAPPING[provider]) {
        continue
      }
      // Period filter
      const periodFilter =
        period?.from && period.to
          ? `${ProductUtils.getPeriodFilter(provider, period)}`
          : 'TRUE'
      // Easier to debug if logging this query
      const query = `
        INSERT into cloud_provider_driver.filter_region ("orgId", "pullFromIntegrationId", "regionCode", "regionName", "provider", "updatedAt")
        (
          SELECT
            "orgId" as "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }" as "pullFromIntegrationId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.REGION
              ]
            }" as "regionCode",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.REGION_NAME
              ]
            }" as "regionName",
            '${provider}' as provider,
            NOW() as "updatedAt"
          FROM
            ${COST_AND_USAGE_TABLE_MAPPING[provider]}
          WHERE
          "orgId" = ${orgId}
          ${
            integrationIds?.length
              ? `AND "integrationId" in (${integrationIds.join(',')})`
              : ''
          }
          AND "${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.REGION_NAME
            ]
          }" != ''
          AND ${periodFilter}
          AND ${this.additionalRegionFilterQuery(provider as CloudProvider)}
          GROUP BY "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.REGION
              ]
            }",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.REGION_NAME
              ]
            }"
        )
        ON CONFLICT DO NOTHING
        `
      try {
        await this.prisma.$executeRawUnsafe(query)
      } catch (e) {
        this.logger.warn(`Error syncing region filter: ${e}`)
      }
    }
  }

  private additionalTagFilterQuery(provider: CloudProvider): string {
    switch (provider) {
      case CloudProvider.ORACLE: {
        return `"value" != ''`
      }
      default: {
        return 'TRUE'
      }
    }
  }
  private additionalRegionFilterQuery(provider: CloudProvider): string {
    switch (provider) {
      case CloudProvider.AWS: {
        return `"product_location_type" = 'AWS Region'`
      }
      default: {
        return 'TRUE'
      }
    }
  }
  private additionalServiceFilterQuery(provider: CloudProvider): string {
    switch (provider) {
      default: {
        return 'TRUE'
      }
    }
  }

  async syncLineItemServiceFilter(
    orgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider'],
      where: {
        orgId,
        id: !integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      const { provider } = integration
      // Skip syncing region if provider still not supported
      if (!COST_AND_USAGE_TABLE_MAPPING[provider]) {
        continue
      }
      // Period filter
      const periodFilter =
        period?.from && period.to
          ? `${ProductUtils.getPeriodFilter(provider, period)}`
          : 'TRUE'

      // Easier to debug if logging this query
      const query = `
        INSERT into cloud_provider_driver.filter_service ("orgId", "pullFromIntegrationId", "serviceCode", "serviceName", "provider", "updatedAt")
        (
          SELECT
            "orgId" as "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }" as "pullFromIntegrationId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.SERVICE_CODE
              ]
            }" as "serviceCode",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.SERVICE_NAME
              ]
            }" as "serviceName",
            '${provider}' as provider,
            NOW() as "updatedAt"
          FROM
            ${COST_AND_USAGE_TABLE_MAPPING[provider]}
          WHERE
          "orgId" = ${orgId}
          ${
            integrationIds?.length
              ? `AND "integrationId" in (${integrationIds.join(',')})`
              : ''
          }
          AND "${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.SERVICE_CODE
            ]
          }" != ''
          AND "${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.SERVICE_NAME
            ]
          }" != ''
          AND ${periodFilter}
          AND ${this.additionalServiceFilterQuery(provider as CloudProvider)}
          GROUP BY "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.SERVICE_CODE
              ]
            }",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.SERVICE_NAME
              ]
            }"
        )
        ON CONFLICT ("orgId", "serviceCode", "provider") DO UPDATE
        SET "serviceName" = EXCLUDED."serviceName"
        `
      try {
        await this.prisma.$executeRawUnsafe(query)
      } catch (e) {
        this.logger.warn(`Error syncing region filter: ${e}`)
      }
    }
  }

  async syncLineItemTagsFilter(
    orgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider'],
      where: {
        orgId,
        id: !integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      const { provider } = integration
      // Skip syncing region if provider still not supported
      if (!COST_AND_USAGE_TABLE_MAPPING[provider]) {
        continue
      }
      // Period filter
      const periodFilter =
        period?.from && period.to
          ? `${ProductUtils.getPeriodFilter(provider, period)}`
          : 'TRUE'

      const pullFromIntegrationId =
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
        ]
      // Easier to debug if logging this query
      const query = `
        INSERT into cloud_provider_driver.tag ("orgId", "pullFromIntegrationId", "key", "value", "type", "provider", "updatedAt")
        (
          SELECT
            "orgId" as "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }" as "pullFromIntegrationId",
            "key",
            "value",
            '${TagType.LINE_ITEM}' as "type",
            '${provider}' as provider,
            NOW() as "updatedAt"
          FROM
            ${COST_AND_USAGE_TABLE_MAPPING[provider]},
            jsonb_each_text(${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.TAGS
              ]
            })
          WHERE
          "orgId" = ${orgId}
          ${
            integrationIds?.length
              ? `AND "integrationId" in (${integrationIds.join(',')})`
              : ''
          }
          AND ${periodFilter}
          AND ${this.additionalTagFilterQuery(provider as CloudProvider)}
        GROUP BY "orgId","key", "value", "${
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
          ]
        }"
        )
        ON CONFLICT DO NOTHING
        `
      try {
        await this.prisma.$executeRawUnsafe(query)
      } catch (e) {
        this.logger.warn(`Error syncing region filter: ${e}`)
      }
    }
  }

  private async listAZFilterByOrg(
    orgId: number,
    newQuery: any[] = [],
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      if (!isEmpty(newQuery)) {
        const azDistinct = await this.prisma
          .withExtension()
          .resourceData.findMany({
            distinct: ['zoneId'],
            where: {
              AND: [
                {
                  isDeleted: false,
                  jobInfo: {
                    integration: {
                      isDeleted: { equals: false },
                      ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                    },
                  },
                },
                ...newQuery,
              ],
            },
          })

        return AzDataFilterTransform(azDistinct)
      }
      const preConditionClause = this.buildCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.AZ,
      )
      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const query = Prisma.sql`
      SELECT DISTINCT rd."zoneId"
      FROM cloud_provider_driver.resource_data rd
      LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
      ${orgQuery.join}
      LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
      WHERE ${orgQuery.where}
        AND i."isDeleted" = false
        AND ji."isDeleted" = false
        AND rd."isDeleted" = false
        ${preConditionClause}
      `

      const azDistinct: ResourceData[] = await this.prisma
        .connectSlaveDB()
        .$queryRaw(query)
      return AzDataFilterTransform(azDistinct)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listResourceTypeFilterByOrg(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const preConditionClause = this.buildCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.RESOURCE_TYPE,
      )
      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const query = Prisma.sql`
      SELECT rt.name, rt.id, rt.label
            FROM cloud_provider_driver.resource_type rt
            INNER JOIN cloud_provider_driver.job_info ji ON ji."resourceTypeId" = rt.id
            INNER JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
            ${orgQuery.join}
            INNER JOIN cloud_provider_driver.resource_data rd ON rd."jobInfoId" = ji.id
            INNER JOIN cloud_provider_driver.resource_category rc ON rt."categoryId" = rc.id
            WHERE ${orgQuery.where}
              AND i."isDeleted" = false
              AND ji."isDeleted" = false
              AND rd."isDeleted" = false
              AND rc.type IN ('CLOUD_RESOURCE')
              ${preConditionClause}
      group by rt.name, rt.id
      `

      const resourceTypeDistinct: ResourceType[] = await this.prisma
        .connectSlaveDB()
        .$queryRaw(query)

      return ResourceTypeDataFilterTransform(resourceTypeDistinct)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private listGroupTypeFilterByOrg(orgId: number): DataFilterType[] {
    try {
      return [
        {
          label: 'Idle Resource',
          value: RecommendationOverviewEnum.IDLE_RESOURCE,
        },
        {
          label: 'Purchase Planning',
          value: RecommendationOverviewEnum.PURCHASE_PLANNING,
        },
        {
          label: 'Rightsizing',
          value: RecommendationOverviewEnum.RIGHTSIZING,
        },
        {
          label: 'Spot',
          value: RecommendationOverviewEnum.SPOT,
        },
      ]
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRecommendTypeFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const recommendations = await this.prisma.recommendation.findMany({
        where: {
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
            },
          },
        },
        select: {
          jobInfo: {
            select: {
              resourceType: {
                select: {
                  name: true,
                  label: true,
                },
              },
            },
          },
        },
      })
      const rtMap = {}
      for (const r of recommendations) {
        if (!(r.jobInfo.resourceType.name in recommendations)) {
          rtMap[r.jobInfo.resourceType.name] = {
            name: r.jobInfo.resourceType.name,
            label: r.jobInfo.resourceType.label,
          }
        }
      }
      const distinctRegions = [
        ...new Set(recommendations.map((r) => r.jobInfo.resourceType.name)),
      ]
      return RecommenderTypeDataFilterTransform(
        distinctRegions.map((r) => rtMap[r]),
      )
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private listRecommendCategoryFilter(): DataFilterType[] {
    return Object.keys(RECOMMENDATION_CATEGORY_RESOURCE_LABEL).map((item) => {
      return {
        label: RECOMMENDATION_CATEGORY_RESOURCE_LABEL[item],
        value: item,
      }
    })
  }

  private listRecommendationResourceSubtypeFilter(
    preConditions: PreConditionFilter[] = [],
  ): DataFilterType[] {
    // Get Resource Subtype list from precondition Resource Type
    const resourceTypeConditions = preConditions?.filter(
      (i) => i.filterType === FilterTypeEnum.RECOMMENDATION_RESOURCE_TYPE,
    )
    const resourceTypeValues = resourceTypeConditions.map((i) => i.value)
    const subtypeLimitFromResourceType = []
    for (const key in RECOMMENDATION_CATEGORY_MAPPING) {
      if (resourceTypeValues?.includes(String(key))) {
        const subtypes: string[] = RECOMMENDATION_CATEGORY_MAPPING[key]
        subtypeLimitFromResourceType.push(...subtypes)
      }
    }

    const res = []
    for (const item in CustomRecommendationSubTypeEnum) {
      const isItemExistOnResourceType =
        !subtypeLimitFromResourceType ||
        subtypeLimitFromResourceType.length === 0 ||
        subtypeLimitFromResourceType.includes(item)

      if (isItemExistOnResourceType) {
        res.push({
          label: RECOMMENDATION_SUBTYPE_LABEL_MAPPING[item] || item,
          value: item,
        })
      }
    }

    return res
  }

  private listRecommendationServiceGroupsFilter(
    preConditions: PreConditionFilter[] = [],
  ): DataFilterType[] {
    // Filter out 'sku-analysis' as it's handled separately (not part of service groups filter)
    const serviceGroups = SERVICE_GROUPS.filter(
      (group) => group.groupId !== 'sku-analysis',
    )

    // If there are preConditions (e.g., provider filter), we could filter service groups
    // For now, return all service groups
    const res = serviceGroups.map((group) => ({
      label: group.groupName,
      value: group.groupId,
    }))

    return res
  }

  private listRecommendationResourceTypeFilter(): DataFilterType[] {
    const res = []
    for (const item in RecommendationOverviewEnum) {
      res.push({
        label: RECOMMENDATION_TYPE_LABEL_MAPPING[item] || item,
        value: item,
      })
    }

    return res
  }

  private listResourceDataStatusFilterByOrg(orgId: number): DataFilterType[] {
    return []
  }

  private async listResourceStateFilterByOrg(
    orgId: number,
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const preConditionClause = this.buildCoreAssetPreConditionClause(
        preConditions,
        FilterTypeEnum.RESOURCE_STATE,
      )
      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const query = Prisma.sql`
      SELECT DISTINCT rd."resourceState"
      FROM cloud_provider_driver.resource_data rd
      LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
      ${orgQuery.join}
      LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
      WHERE ${orgQuery.where}
        AND i."isDeleted" = false
        AND ji."isDeleted" = false
        AND rd."isDeleted" = false
        ${preConditionClause}
      `

      const statusDistinct: ResourceData[] = await this.prisma
        .connectSlaveDB()
        .$queryRaw(query)

      return ResourceStateDataFilterTransform(statusDistinct)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listContainerClusterStateFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const clusterStatusDistinct = await this.prisma
        .withExtension()
        .resourceData.findMany({
          distinct: ['resourceState'],
          include: {
            container: {
              select: {
                id: true,
              },
            },
          },
          where: {
            isDeleted: false,
            jobInfo: {
              integration: {
                isDeleted: { equals: false },
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              },
            },
            NOT: {
              container: null,
            },
          },
        })

      const result = ContainerClusterStateDataFilterTransform(
        clusterStatusDistinct as (ResourceData & {
          container: Container
        })[],
      )
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listContainerNodeStateFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const nodeStatusDistinct = await this.prisma
        .withExtension()
        .resourceData.findMany({
          distinct: ['resourceState'],
          include: {
            container: {
              select: {
                id: true,
                containerNode: {
                  select: {
                    containerId: true,
                  },
                },
              },
            },
          },
          where: {
            isDeleted: false,
            jobInfo: {
              integration: {
                isDeleted: { equals: false },
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              },
            },
            container: {
              containerNode: {
                some: {
                  NOT: {
                    containerId: null,
                  },
                },
              },
            },
          },
        })

      const result = ContainerClusterStateDataFilterTransform(
        nodeStatusDistinct as (ResourceData & {
          container: {
            id: number
            containerNode: {
              containerId: number
            }[]
          }
        })[],
      )
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listContainerPodStateFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const podStatusDistinct = await this.prisma.containerPod.findMany({
        distinct: ['isScheduled'],
        where: {
          isDeleted: false,
          containerNode: {
            container: {
              resourceData: {
                jobInfo: {
                  integration: {
                    isDeleted: { equals: false },
                    ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  },
                },
              },
            },
          },
        },
      })

      const result = ContainerPodStateDataFilterTransform(podStatusDistinct)
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listContainerNamespaceStateFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const namespaceStatusDistinct =
        await this.prisma.containerNamespace.findMany({
          distinct: ['resourceState'],
          where: {
            isDeleted: false,
            container: {
              resourceData: {
                jobInfo: {
                  integration: {
                    isDeleted: { equals: false },
                    ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  },
                },
              },
            },
          },
        })
      const result = ContainerNamespaceStateDataFilterTransform(
        namespaceStatusDistinct,
      )
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listContainerPricingModelFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const pricingModelDistinct = await this.prisma.containerNode.findMany({
        distinct: ['resourceTypeId'],
        where: {
          isDeleted: false,
          container: {
            resourceData: {
              jobInfo: {
                integration: {
                  isDeleted: false,
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                },
              },
            },
          },
        },
        include: {
          resourceType: {
            select: {
              name: true,
            },
          },
        },
      })

      const result =
        ContainerNodePricingModelDataFilterTransform(pricingModelDistinct)
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listContainerInstanceTypeFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const instanceTypeDistinct = await this.prisma.containerNode.findMany({
        distinct: ['instanceType'],
        where: {
          instanceType: {
            not: null,
          },
          isDeleted: false,
          container: {
            resourceData: {
              jobInfo: {
                integration: {
                  isDeleted: false,
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                },
              },
            },
          },
        },
      })

      const result =
        ContainerNodeInstanceTypeDataFilterTransform(instanceTypeDistinct)
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listAccountTagFilterByOrg(
    orgId: number,
    query: FindManyTagDto = {},
  ): Promise<DataFilterType[]> {
    const { where, searchValue, precondition, ...dto } = query
    try {
      const integrations = await this.prisma.integration.findMany({
        where: {
          AND: [
            {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
              status: {
                equals: 'ACTIVE',
              },
            },
            ...(precondition?.length > 0 ? precondition : []),
          ],
        },
        include: {
          accountTagMapping: true,
        },
      })
      const accountTagIds: Set<number> = new Set()
      integrations.forEach((i) => {
        i.accountTagMapping.forEach((j) => {
          accountTagIds.add(j.tagId)
        })
      })

      const accountTags = await this.prisma.tag.findMany({
        where: {
          id: {
            in: Array.from(accountTagIds),
          },
          orgId,
          isDeleted: false,
          type: TagType.ACCOUNT,
        },
      })

      return TagDataFilterTransform(accountTags)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listTagFilterByOrg(
    orgId: number,
    query: FindManyTagDto = {},
    preConditions: PreConditionFilter[] = [],
  ): Promise<DataFilterType[]> {
    const { where, searchValue, precondition, ...dto } = query
    const hasScopedPreCondition = preConditions.length > 0
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const preConditionClause = this.buildCoreAssetPreConditionClause(
      preConditions,
      FilterTypeEnum.TAG,
    )
    const providerValues = this.getPreConditionValues(
      preConditions,
      FilterTypeEnum.PROVIDER,
    )
    const integrationIds = this.getPreConditionValues(
      preConditions,
      FilterTypeEnum.INTEGRATION_ID,
    )
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value))
      .map((value) => Math.trunc(value))
    const lineItemProviderClause = providerValues.length
      ? Prisma.sql`AND t."provider"::text IN (${Prisma.join(
          Array.from(new Set(providerValues)),
        )})`
      : Prisma.empty
    const lineItemIntegrationClause = integrationIds.length
      ? Prisma.sql`AND t."pullFromIntegrationId" IN (${Prisma.join(
          Array.from(new Set(integrationIds)),
        )})`
      : Prisma.empty

    const rawQuery = hasScopedPreCondition
      ? Prisma.sql`
        SELECT
          MIN(t."id") AS "id",
          t."key",
          t.value
        FROM
          cloud_provider_driver.tag t
        LEFT JOIN (
          SELECT
            DISTINCT tm."tagId"
          FROM
            cloud_provider_driver.tag_mapping tm
          LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = tm."resourceDataId"
          LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
          LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
          ${orgQuery.join}
          LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
          WHERE
            ${orgQuery.where}
            AND i."isDeleted" = FALSE
            AND ji."isDeleted" = FALSE
            AND rd."isDeleted" = FALSE
            ${preConditionClause}
          ) AS "TM" ON
          t."id" = "TM"."tagId"
        WHERE
          t."orgId" = ${orgId}
          AND (t."type" = 'LINE_ITEM' OR ("TM"."tagId" IS NOT NULL AND (t."type" = 'AUTO_DISCOVERY' OR t."type" = 'USER_DEFINE')))
          AND (
            t."type" != 'LINE_ITEM'
            OR (
              t."type" = 'LINE_ITEM'
              ${lineItemProviderClause}
              ${lineItemIntegrationClause}
            )
          )
          AND t."isDeleted" = FALSE
          AND t."key" NOT IN (${Prisma.join([
            ...Object.values(CloudverseTagKeyEnum),
          ])})
        GROUP BY t."key", t.value
      `
      : Prisma.sql`
        SELECT
          MIN(t."id") AS "id",
          t."key",
          t.value
        FROM
          cloud_provider_driver.tag t
        LEFT JOIN (
          SELECT
            DISTINCT tm."tagId"
          FROM
            cloud_provider_driver.tag_mapping tm
          INNER JOIN cloud_provider_driver.resource_data rd ON rd.id = tm."resourceDataId"
          WHERE rd."isDeleted" = FALSE
        ) AS "TM" ON
          t."id" = "TM"."tagId"
        WHERE
          t."orgId" = ${orgId}
          AND (t."type" = 'LINE_ITEM' OR ("TM"."tagId" IS NOT NULL AND (t."type" = 'AUTO_DISCOVERY' OR t."type" = 'USER_DEFINE')))
          AND t."isDeleted" = FALSE
          AND t."key" NOT IN (${Prisma.join([
            ...Object.values(CloudverseTagKeyEnum),
          ])})
        GROUP BY t."key", t.value
      `

    const tags = await this.prisma.connectSlaveDB().$queryRaw<
      Array<{
        id: number
        key: string
        value: string
      }>
    >(rawQuery)

    return TagDataFilterTransform(tags)
  }

  private async listLineItemTagFilter(
    orgId: number,
    preconditions: any[] = [],
  ): Promise<DataFilterType[]> {
    const tags = await this.prisma.connectSlaveDB().tag.findMany({
      where: {
        AND: [
          {
            orgId,
            isDeleted: false,
            type: TagType.LINE_ITEM,
          },
          ...preconditions,
        ],
      },
      select: {
        id: true,
        key: true,
        value: true,
        provider: true,
      },
    })

    return TagDataFilterTransform(tags)
  }

  private async listLineItemServiceFilter(
    orgId: number,
    preconditions: any[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const services = await this.prisma
        .connectSlaveDB()
        .filterService.findMany({
          where: {
            AND: [{ orgId }, ...preconditions],
          },
          select: {
            provider: true,
            serviceCode: true,
            serviceName: true,
          },
          orderBy: {
            serviceName: 'asc',
          },
        })
      return services.map((service) => ({
        label: service.serviceName,
        value: service.serviceCode,
        variant: {
          provider: service.provider,
        },
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }
  private async listLineItemRegionFilter(
    orgId: number,
    preconditions: any[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const regions = await this.prisma.connectSlaveDB().filterRegion.findMany({
        where: {
          AND: [{ orgId }, ...preconditions],
        },
        select: {
          provider: true,
          regionCode: true,
          regionName: true,
        },
        orderBy: {
          regionName: 'asc',
        },
      })
      return regions.map((region) => ({
        label: region.regionName,
        value: region.regionCode,
        variant: {
          provider: region.provider,
        },
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listLineItemResourceGroupFilter(
    orgId: number,
    preconditions: any[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const resourceGroups = await this.prisma
        .connectSlaveDB()
        .resourceGroup.findMany({
          where: {
            AND: [{ orgId }, ...preconditions],
          },
          select: {
            provider: true,
            resourceGroupCode: true,
            resourceGroupName: true,
          },
          orderBy: {
            resourceGroupName: 'asc',
          },
        })
      return resourceGroups.map((resourceGroup) => ({
        label: resourceGroup.resourceGroupName,
        value: resourceGroup.resourceGroupCode,
        variant: {
          provider: resourceGroup.provider,
        },
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listDeptFilterByOrg(
    orgId: number,
    accessToken: string,
  ): Promise<DataFilterType[]> {
    try {
      let orgCharts = []
      try {
        orgCharts = await PlatformIAMUtils.getOrgCharts(orgId, accessToken)
      } catch (error) {
        this.logger.error(error)
      }

      return orgCharts.map((dept) => ({
        label: dept?.label,
        value: dept?.id,
      }))
    } catch (e) {
      throw new BadRequestException(e)
    }
  }

  private async listIntegrationFilterByOrg(
    orgId: number,
    preConditions: any[] = [],
  ) {
    try {
      const isDataFilterPreCondition = preConditions.some(
        (item) => item?.filterType,
      )
      if (!isDataFilterPreCondition) {
        const integrations = await this.prisma.integration.findMany({
          where: {
            AND: [
              {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
                status: {
                  equals: 'ACTIVE',
                },
              },
              ...preConditions,
            ],
          },
          select: {
            id: true,
            name: true,
            provider: true,
          },
          orderBy: {
            name: 'asc',
          },
        })

        return IntegrationDataFilterTransform(integrations as Integration[], [
          'provider',
        ])
      }

      const preConditionClause = this.buildCoreAssetPreConditionClause(
        preConditions as PreConditionFilter[],
        FilterTypeEnum.INTEGRATION_ID,
      )
      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const integrations = await this.prisma.connectSlaveDB().$queryRaw<
        Integration[]
      >(Prisma.sql`
        SELECT DISTINCT i.id, i.name, i.provider
        FROM cloud_provider_driver.resource_data rd
        LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        ${orgQuery.join}
        LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
        WHERE ${orgQuery.where}
          AND i."isDeleted" = FALSE
          AND ji."isDeleted" = FALSE
          AND rd."isDeleted" = FALSE
          AND i.status = 'ACTIVE'
          ${preConditionClause}
        ORDER BY i.name ASC
      `)

      return IntegrationDataFilterTransform(integrations as Integration[], [
        'provider',
      ])
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listIntegrationStatusFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const statusDistinct = await this.prisma.integration.findMany({
        distinct: ['status'],
        where: {
          isDeleted: false,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        },
      })

      const result = IntegrationStatusDataFilterTransform(statusDistinct)

      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listAplicationFilterByOrg(
    orgId: number,
    perspectiveType: PerspectiveType = PerspectiveType.PRODUCT,
  ): Promise<DataFilterType[]> {
    try {
      const products = await PlatformIAMUtils.getActiveProducts(
        orgId,
        perspectiveType,
      )

      return ProductDataFilterTransform(products)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async getAllPerspectiveHierarchy(
    orgId: number,
    userId: number,
  ): Promise<DataFilterType[]> {
    const data: DataFilterType[] = []

    const permissions = await PlatformIAMUtils.getPerspectivePermissions(
      userId,
      orgId,
    )

    const { needToFilterPerspective, entityIds, organizationalIds } =
      permissions
    let { perspectiveHierarchies, entities } =
      await PlatformIAMUtils.getPerspectiveHierarchiesAndEntities(orgId)

    if (needToFilterPerspective) {
      perspectiveHierarchies = perspectiveHierarchies.filter((item) =>
        organizationalIds.includes(item.id),
      )

      entities = entities.filter((item) => entityIds.includes(item.id))
    }

    perspectiveHierarchies.forEach((item) => {
      data.push({
        label: item.name,
        value: item.id,
        type: item.path
          ? ScopePerspectiveHierarchyTypeEnum.ORG
          : ScopePerspectiveHierarchyTypeEnum.ROOT,
      })
    })
    entities.forEach((item) => {
      data.push({
        label: item.name,
        value: item.id,
        type: ScopePerspectiveHierarchyTypeEnum.ENTITY,
      })
    })
    return data
  }

  private async getAllOrganizationalPerspectives(
    orgId: number,
    userId: number,
  ): Promise<DataFilterType[]> {
    const permissions = await PlatformIAMUtils.getPerspectivePermissions(
      userId,
      orgId,
    )

    const { needToFilterPerspective, organizationalIds } = permissions

    const permissionFilter = needToFilterPerspective
      ? Prisma.sql`AND ph.id IN (${Prisma.join(organizationalIds)})`
      : Prisma.empty

    const query = Prisma.sql`
      SELECT
        id,
        name
      FROM
        platform_iam."PerspectiveHierarchy" ph
      WHERE
        ph."isDeleted" = FALSE
        AND ph."path" IS NOT NULL
        AND ph."organizationId" = ${orgId}
        ${permissionFilter}
    `

    const rawOrganizationalPerspectives = await this.prisma
      .connectSlaveDB()
      .$queryRaw<ProductInfoInterface[]>(query)

    const results: DataFilterType[] = rawOrganizationalPerspectives.map(
      (item) => ({
        label: item.name,
        value: item.id,
        type: PerspectiveHierarchyType.ORGANIZATIONAL_PERSPECTIVE,
      }),
    )

    return results
  }

  private async getAllPerspectiveEntity(
    orgId: number,
    userId: number,
  ): Promise<DataFilterType[]> {
    const data: DataFilterType[] = []

    const permissions = await PlatformIAMUtils.getPerspectivePermissions(
      userId,
      orgId,
    )

    const { needToFilterPerspective, entityIds } = permissions

    let entities = await PlatformIAMUtils.getActiveProducts(orgId)

    if (needToFilterPerspective) {
      entities = entities.filter((entity) => entityIds.includes(entity.id))
    }

    entities.forEach((item) => {
      data.push({
        label: item.name,
        value: item.id,
        type: 'PERSPECTIVE',
      })
    })
    return data
  }

  private async getAllPerspectives(
    orgId: number,
    userId: number,
  ): Promise<DataFilterType[]> {
    try {
      const data: DataFilterType[] = []

      const permissions = await PlatformIAMUtils.getPerspectivePermissions(
        userId,
        orgId,
      )

      const { needToFilterPerspective, entityIds } = permissions

      let [products, customers] = await Promise.all([
        PlatformIAMUtils.getActiveProducts(orgId, PerspectiveType.PRODUCT),
        PlatformIAMUtils.getActiveProducts(orgId, PerspectiveType.CUSTOMER),
      ])

      if (needToFilterPerspective) {
        products = products.filter((product) => entityIds.includes(product.id))

        customers = customers.filter((customer) =>
          entityIds.includes(customer.id),
        )
      }

      products.forEach((product) => {
        data.push({
          label: product.name,
          value: product.id,
          type: PerspectiveType.PRODUCT,
        })
      })

      customers.forEach((customer) => {
        data.push({
          label: customer.name,
          value: customer.id,
          type: PerspectiveType.CUSTOMER,
        })
      })

      return data
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listAssetFilterByOrg(
    orgId: number,
    newQuery: any[] = [],
  ): Promise<DataFilterType[]> {
    try {
      const assets = await this.prisma.withExtension().resourceData.findMany({
        where: {
          AND: [
            {
              isDeleted: false,
              jobInfo: {
                integration: {
                  isDeleted: { equals: false },
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                },
              },
            },
            ...newQuery,
          ],
        },
      })
      return AssetFilterTransform(assets)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listPerspectiveFilterByOrg(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const data: DataFilterType[] = []

      const products = await PlatformIAMUtils.getActiveProducts(
        orgId,
        PerspectiveType.PRODUCT,
      )

      if (products?.length) {
        data.push({
          label: 'Product',
          value: PerspectiveType.PRODUCT,
        })
      }

      const customers = await PlatformIAMUtils.getActiveProducts(
        orgId,
        PerspectiveType.CUSTOMER,
      )

      if (customers?.length) {
        data.push({
          label: 'Customer',
          value: PerspectiveType.CUSTOMER,
        })
      }

      return data
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listSubCategoryFilterByOrg(
    orgId: number,
    precondition: FilterConditionType[],
  ): Promise<DataFilterType[]> {
    try {
      let integrationIds = []
      let categories = []
      if (!precondition?.length) return []

      for (const condition of precondition) {
        const { type, values } = condition
        switch (type) {
          case ScopeTypeEnum.ACCOUNT:
            integrationIds = values
            break

          case ScopeTypeEnum.COST_ANALYTIC_CATEGORY:
            categories = values
            break
        }
      }

      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const resourceTypeQuery = Prisma.sql`
        SELECT
          rt.label,
          ${this.sharedService.assetCategoryQuery()}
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
        WHERE
          i.id IN (${Prisma.join(integrationIds)})
          AND ${orgQuery.where}
          AND ji."isDeleted" = FALSE
          AND rd."isDeleted" = FALSE
      `

      const resourceTypeTransformQuery = Prisma.sql`
        WITH
          asset_type(name, category) AS (${resourceTypeQuery})
        SELECT
          ${this.sharedService.transformCategoryNameQuery()}
        FROM asset_type ac
        WHERE
          ac.category IN (${Prisma.join(categories)})
          AND ac.category <> ${CostAnalyticCategoryEnum.UNKNOWN}
      `

      const query = Prisma.sql`
        WITH
          asset_type_transform(sub_category) AS (${resourceTypeTransformQuery})
        SELECT
          sub_category AS "subCategory"
        FROM asset_type_transform
        GROUP BY sub_category
      `

      const nodes = await this.prisma
        .connectSlaveDB()
        .$queryRaw<{ subCategory: string }[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return nodes.map((item) => ({
        label: item.subCategory,
        value: item.subCategory,
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getCustomDataFilter(
    orgId: number,
    userId: number,
    dataFilterInput: CustomDataFilterInput,
    accessToken?: string,
  ): Promise<DataFilterType[]> {
    const { filterType, filterTypeIds, precondition, isUsedForPerspective } =
      dataFilterInput
    const customQuery =
      PrismaUtils.buildFilterQueryFromPrecondition(dataFilterInput)
    let data: DataFilterType[] = []
    switch (filterType) {
      case ScopeTypeEnum.TENANT:
        return []

      case ScopeTypeEnum.PROVIDER:
        data = await this.listProviderFilterByOrg(orgId)
        break

      case ScopeTypeEnum.ACCOUNT:
        data = await this.listIntegrationFilterByOrg(orgId, customQuery)
        break

      case ScopeTypeEnum.REGION:
        data = await this.listRegionFilterByOrg(orgId, customQuery)
        break

      case ScopeTypeEnum.AZ:
        return await this.listAZFilterByOrg(orgId, customQuery)

      case ScopeTypeEnum.CATEGORY:
        data = await this.listResourceTypeFilterByOrg(orgId)
        break

      case ScopeTypeEnum.PRODUCT:
        data = await this.listAplicationFilterByOrg(
          orgId,
          PerspectiveType.PRODUCT,
        )
        break

      case ScopeTypeEnum.CUSTOMER:
        data = await this.listAplicationFilterByOrg(
          orgId,
          PerspectiveType.CUSTOMER,
        )
        break

      case ScopeTypeEnum.ASSET:
        return await this.listAssetFilterByOrg(orgId, customQuery)

      case ScopeTypeEnum.PERSPECTIVE:
        data = await this.listPerspectiveFilterByOrg(orgId)
        break

      case ScopeTypeEnum.PERSPECTIVES:
        return this.getAllPerspectives(orgId, userId)

      case ScopeTypeEnum.PERSPECTIVE_ENTITY:
        return this.getAllPerspectiveEntity(orgId, userId)

      case ScopeTypeEnum.PERSPECTIVE_HIERARCHY:
        return this.getAllPerspectiveHierarchy(orgId, userId)

      case ScopeTypeEnum.ORGANIZATIONAL_PERSPECTIVE:
        return this.getAllOrganizationalPerspectives(orgId, userId)

      case ScopeTypeEnum.TAG: {
        const tagResults = await this.listTagFilterByOrg(orgId, {
          precondition: customQuery,
        })
        // MCP-6178: If fetch data for perspective, add empty tag
        if (isUsedForPerspective) {
          tagResults.unshift({
            label: '[Empty]',
            value: UNTAGGED_VALUE,
          })
        }

        data = tagResults
        break
      }

      case ScopeTypeEnum.COST_ANALYTIC_CATEGORY:
        return this.listSubCategoryFilterByOrg(orgId, precondition)

      case ScopeTypeEnum.PERSPECTIVE_TYPE:
        return [
          {
            label: 'Organizational',
            value: PerspectiveHierarchyType.ORGANIZATIONAL_PERSPECTIVE,
          },
          {
            label: 'Entity',
            value: PerspectiveHierarchyType.PERSPECTIVE_ENTITY,
          },
        ]

      case ScopeTypeEnum.PERSPECTIVE_CATEGORY:
        return this.listEntityCategory(orgId)

      case ScopeTypeEnum.ACCOUNT_TAG:
        return this.listAccountTagFilterByOrg(orgId, {
          precondition: customQuery,
        })

      default:
        return []
    }

    if (filterTypeIds?.length) {
      if (filterType === ScopeTypeEnum.REGION) {
        //["ap-southeast-2"]
        data = data.filter((item) => {
          const value = `["${item.value}"]`
          return filterTypeIds.includes(value)
        })
      } else {
        data = data.filter((item) =>
          filterTypeIds.includes(item.value.toString()),
        )
      }
    }

    return data
  }

  async getLineItemsFilter(
    orgId: number,
    dataFilterInput: CustomDataFilterInput,
  ): Promise<DataFilterType[]> {
    // Old logic, will be re-worked ========================
    const {
      filterType,
      isUsedForPerspective,
      perspectiveId,
      period,
      filter,
      provider,
    } = dataFilterInput
    const queryByPrecondition =
      PrismaUtils.buildLineItemFilterQueryFromPrecondition(dataFilterInput)
    // =====================================================
    let data: DataFilterType[] = []
    const cacheKey = RedisCacheUtils.buildKey(
      orgId,
      filterType,
      perspectiveId,
      JSON.stringify(dataFilterInput),
    )

    switch (filterType) {
      case ScopeTypeEnum.RESOURCE_GROUP: {
        if (perspectiveId) {
          // Get from cache
          const cacheData = await this.redisCacheService.get(cacheKey)
          if (cacheData) {
            data = cacheData
          } else {
            const resourceGroupCodes =
              await this.getDistinctFilterFromPerspective(
                orgId,
                perspectiveId,
                period,
                CostAndUsageLineItemColumn.RESOURCE_GROUP,
                filter,
              )
            const resourceGroupNames = await this.prisma.resourceGroup.findMany(
              {
                where: {
                  resourceGroupCode: {
                    in: resourceGroupCodes.map((item) => item.value.toString()),
                  },
                  orgId,
                },
                select: {
                  provider: true,
                  resourceGroupCode: true,
                  resourceGroupName: true,
                },
              },
            )
            const resourceGroupNameMapping = resourceGroupNames.reduce(
              (acc, item) => {
                acc[`${item.resourceGroupCode}-${item.provider}`] = item
                return acc
              },
              {} as Record<
                string,
                {
                  provider: string
                  resourceGroupName: string
                  resourceGroupCode: string
                }
              >,
            )
            data = resourceGroupCodes.map((item) => ({
              label:
                resourceGroupNameMapping[
                  `${item.value}-${item.variant?.provider}`
                ]?.resourceGroupName.toString() || item.value.toString(),
              value: item.value.toString(),
              variant: item.variant,
            }))
          }
        } else {
          data = await this.listLineItemResourceGroupFilter(
            orgId,
            queryByPrecondition,
          )
        }
        break
      }

      case ScopeTypeEnum.PROVIDER: {
        if (perspectiveId) {
          // Get from cache
          const cacheData = await this.redisCacheService.get(cacheKey)
          if (cacheData) {
            data = cacheData
          } else {
            data = await this.getListProviderFilterFromPerspective(
              orgId,
              perspectiveId,
            )
          }
        } else {
          data = await this.listProviderFilterByOrg(orgId)
        }
        break
      }

      case ScopeTypeEnum.ACCOUNT:
      case ScopeTypeEnum.INTEGRATION_ID: {
        if (perspectiveId || provider) {
          // Get from cache
          const cacheData = await this.redisCacheService.get(cacheKey)
          if (cacheData) {
            data = cacheData
          } else {
            data = await this.getDistinctFilterFromPerspective(
              orgId,
              perspectiveId,
              period,
              CostAndUsageLineItemColumn.INTEGRATION_ID,
              filter,
              provider as CloudProvider,
            )
            const integrationData = await this.prisma
              .connectSlaveDB()
              .integration.findMany({
                where: {
                  id: {
                    in: data.map((item) => Number(item.value)),
                  },
                  isDeleted: false,
                  orgId,
                },
                select: {
                  id: true,
                  name: true,
                  provider: true,
                },
              })
            data = integrationData.map((item) => ({
              label: item.name,
              value: item.id,
              variant: {
                provider: item.provider,
              },
            })) as DataFilterType[]
          }
        } else {
          data = await this.listIntegrationFilterByOrg(
            orgId,
            queryByPrecondition,
          )
        }
        break
      }

      case ScopeTypeEnum.BILLING_ACCOUNT: {
        data = await this.listIntegrationFilterByOrg(orgId, queryByPrecondition)
        break
      }

      case ScopeTypeEnum.REGION: {
        if (perspectiveId) {
          const cacheData = await this.redisCacheService.get(cacheKey)
          if (cacheData) {
            data = cacheData
          } else {
            data = await this.getDistinctFilterFromPerspective(
              orgId,
              perspectiveId,
              period,
              CostAndUsageLineItemColumn.REGION,
              filter,
              provider as CloudProvider,
            )
          }
        } else {
          data = await this.listLineItemRegionFilter(orgId, queryByPrecondition)
        }
        break
      }

      case ScopeTypeEnum.CATEGORY: {
        if (perspectiveId) {
          // Get from cache
          const cacheData = await this.redisCacheService.get(cacheKey)
          if (cacheData) {
            data = cacheData
          } else {
            const serviceCodes = await this.getDistinctFilterFromPerspective(
              orgId,
              perspectiveId,
              period,
              CostAndUsageLineItemColumn.SERVICE_CODE,
              filter,
            )
            const servicesNames = await this.prisma.filterService.findMany({
              where: {
                serviceCode: {
                  in: serviceCodes.map((item) => item.value.toString()),
                },
                orgId,
              },
              select: {
                provider: true,
                serviceCode: true,
                serviceName: true,
              },
            })
            const serviceNameMapping = servicesNames.reduce((acc, item) => {
              acc[`${item.serviceCode}-${item.provider}`] = item
              return acc
            }, {} as Record<string, { provider: string; serviceName: string; serviceCode: string }>)
            data = serviceCodes.map((item) => ({
              label:
                serviceNameMapping[
                  `${item.value}-${item.variant?.provider}`
                ]?.serviceName.toString() || item.value.toString(),
              value: item.value.toString(),
              variant: item.variant,
            }))
          }
        } else {
          data = await this.listLineItemServiceFilter(
            orgId,
            queryByPrecondition,
          )
        }
        break
      }

      case ScopeTypeEnum.TAG: {
        if (perspectiveId || provider) {
          // Get from cache
          const cacheData = await this.redisCacheService.get(cacheKey)
          if (cacheData) {
            data = cacheData
          } else {
            data = await this.getDistincTagFromPerspective(
              orgId,
              perspectiveId,
              provider as CloudProvider,
            )
          }
        } else {
          const tagResults = await this.listLineItemTagFilter(
            orgId,
            queryByPrecondition,
          )
          // MCP-6178: If fetch data for perspective, add empty tag
          if (isUsedForPerspective) {
            tagResults.unshift({
              label: '[Empty]',
              value: UNTAGGED_VALUE,
            })
          }
          data = tagResults
        }
        break
      }

      case ScopeTypeEnum.OPERATION: {
        // Get from cache
        const cacheData = await this.redisCacheService.get(cacheKey)
        if (cacheData) {
          data = cacheData
        }
        if (perspectiveId || provider) {
          data = await this.getDistinctFilterFromPerspective(
            orgId,
            perspectiveId,
            period,
            CostAndUsageLineItemColumn.OPERATION,
            filter,
            provider as CloudProvider,
          )
        } else {
          data = await this.costAndUsageService.getDistincColumnByPerspective(
            orgId,
            CostAndUsageLineItemColumn.OPERATION,
            period,
            [],
            filter,
            provider as CloudProvider,
          )
        }
        break
      }

      case ScopeTypeEnum.TYPE: {
        // Get from cache
        const cacheData = await this.redisCacheService.get(cacheKey)
        if (cacheData) {
          data = cacheData
        }
        if (perspectiveId || provider) {
          data = await this.getDistinctFilterFromPerspective(
            orgId,
            perspectiveId,
            period,
            CostAndUsageLineItemColumn.TYPE,
            filter,
            provider as CloudProvider,
          )
        } else {
          data = await this.costAndUsageService.getDistincColumnByPerspective(
            orgId,
            CostAndUsageLineItemColumn.TYPE,
            period,
            [],
            filter,
            provider as CloudProvider,
          )
        }
        break
      }
      default:
        return []
    }

    // Sort by label alphabetically (asc) before return
    // Unique by label
    const uniqueData = new Map<string, DataFilterType>()
    data.forEach((item) => {
      uniqueData.set(item.value.toString(), item)
    })
    data = Array.from(uniqueData.values()).sort((a, b) =>
      a.label.localeCompare(b.label),
    )

    // Cache data
    try {
      // We only cache data for perspective since the data is too large
      await this.redisCacheService.set(cacheKey, data, {
        ttl: DURATION._5_MIN_S,
      })
    } catch (e) {
      this.logger.warn(`Failed to cache data: ${e}`)
    }
    return data
  }

  buildFilterCacheKey(org: number, filterType: FilterTypeEnum): string {
    return `${APP_NAME_CACHE_KEY}_ORG_${org}_FILTER_${filterType}`
  }

  async getListProviderFilterFromPerspective(
    orgId: number,
    perspectiveId: number,
  ): Promise<DataFilterType[]> {
    if (!perspectiveId) {
      return []
    }
    try {
      const perspectiveFilterRules: ScopeFilterType[] =
        await ProductUtils.getProductFilterRules(
          orgId,
          perspectiveId,
          this.prisma,
        )
      const providers = ProductUtils.getProvider(perspectiveFilterRules)
      return providers.map((provider) => ({
        label: provider,
        value: provider,
      }))
    } catch (e) {
      this.logger.warn(`Failed to get provider filter from perspective: ${e}`)
      return []
    }
  }

  async getDistinctFilterFromPerspective(
    orgId: number,
    perspectiveId: number,
    period: DateRange,
    column: CostAndUsageLineItemColumn,
    filter?: LineItemFilter,
    provider?: CloudProvider,
  ): Promise<DataFilterType[]> {
    let perspectiveFilterRules: ScopeFilterType[]
    if (perspectiveId)
      perspectiveFilterRules = await ProductUtils.getProductFilterRules(
        orgId,
        perspectiveId,
        this.prisma,
      )
    const values = await this.costAndUsageService.getDistincColumnByPerspective(
      orgId,
      column,
      period,
      perspectiveFilterRules,
      filter,
      provider,
    )

    return values
  }

  async getDistincTagFromPerspective(
    orgId: number,
    perspectiveId: number,
    provider?: CloudProvider,
  ): Promise<DataFilterType[]> {
    if (!perspectiveId && !provider) {
      return []
    }
    try {
      let tags
      if (provider) {
        tags = await this.prisma.connectSlaveDB().tag.findMany({
          where: {
            provider,
            orgId,
          },
          select: {
            id: true,
            key: true,
            value: true,
            provider: true,
          },
        })
      } else {
        const perspectiveFilterRules: ScopeFilterType[] =
          await ProductUtils.getProductFilterRules(
            orgId,
            perspectiveId,
            this.prisma,
          )
        const tagsFilter = perspectiveFilterRules.filter(
          (item) => item.type === ScopeTypeEnum.TAG,
        )
        const providerFilter = perspectiveFilterRules.filter(
          (item) => item.type === ScopeTypeEnum.PROVIDER,
        )
        const tagIds = tagsFilter.reduce((acc, item) => {
          return [...acc, ...item.values]
        }, [])

        const providers = providerFilter.reduce((acc, item) => {
          return [...acc, ...item.values]
        }, [])

        tags = await this.prisma.connectSlaveDB().tag.findMany({
          where: {
            id: tagIds.length ? { in: tagIds } : undefined,
            provider: providers.length ? { in: providers } : undefined,
            orgId,
          },
          select: {
            id: true,
            key: true,
            value: true,
            provider: true,
          },
        })
      }

      return TagDataFilterTransform(tags)
    } catch (e) {
      this.logger.warn(`Failed to get tag filter from perspective: ${e}`)
      return []
    }
  }

  async deleteAllFilterCache(org: number, filterType?: FilterTypeEnum[]) {
    const initFilter = filterType ? filterType : Object.values(FilterTypeEnum)
    await Promise.allSettled(
      initFilter.map(async (filterType) =>
        this.redisCacheService
          .del(this.buildFilterCacheKey(org, filterType))
          .catch((e) => {
            this.logger.warn(e)
          }),
      ),
    )
  }

  async autoCacheFilter(org: number, filterType?: FilterTypeEnum[]) {
    // Filter type enum and department as it require accesstoken and query
    const initFilter = filterType
      ? filterType
      : Object.values(FilterTypeEnum).filter(
          (item) =>
            !(
              item === FilterTypeEnum.TAG || item === FilterTypeEnum.DEPARTMENT
            ),
        )
    await Promise.all(
      initFilter.map(async (filterType) =>
        this.dataFilter(org, filterType).catch((e) => {
          this.logger.warn(e)
        }),
      ),
    )
  }

  async renewFilterCache(org: number, filterType?: FilterTypeEnum[]) {
    await this.deleteAllFilterCache(org, filterType)
    await this.autoCacheFilter(org, filterType)
  }

  private async listReportCategoryFilterByOrg(
    orgId: number,
  ): Promise<Array<DataFilterType>> {
    const categories = await this.prisma.reportDefinition.findMany({
      distinct: ['category'],
      where: {
        isDeleted: false,
        orgId,
      },
      select: {
        category: true,
      },
    })
    return categories.map((category) => ({
      label: StringUtils.convertEnumValueToLabel(category.category),
      value: category.category,
    }))
  }

  private async listReportGranularityFilterByOrg(
    orgId: number,
  ): Promise<Array<DataFilterType>> {
    const granularities = await this.prisma.reportDefinition.findMany({
      distinct: ['granularity'],
      where: {
        isDeleted: false,
        orgId,
      },
    })
    return granularities.map((granularity) => ({
      label: StringUtils.convertEnumValueToLabel(granularity.granularity),
      value: granularity.granularity,
    }))
  }

  private listReportStatusFilterByOrg(): DataFilterType[] {
    return [
      {
        label: StringUtils.convertEnumValueToLabel(ReportStatus.ACTIVE),
        value: ReportStatus.ACTIVE,
      },
      {
        label: StringUtils.convertEnumValueToLabel(ReportStatus.EXPIRED),
        value: ReportStatus.EXPIRED,
      },
    ]
  }

  private async listRiServiceFilter(
    orgId: number,
    type: FilterTypeEnum,
    preconditons?: PreConditionFilter[],
  ): Promise<DataFilterType[]> {
    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)

    const filterQueryParts: any[] = []
    const ALLOWED_PRE_CONDITION_FILTERS = [
      FilterTypeEnum.PROVIDER,
      FilterTypeEnum.INTEGRATION_ID,
      FilterTypeEnum.RI_STATUS,
    ]
    // filter preconditions
    const preconditions = preconditons?.filter((item) =>
      ALLOWED_PRE_CONDITION_FILTERS.includes(item.filterType),
    )
    // build filter query
    if (preconditions.length > 0) {
      for (const precondition of preconditions) {
        const { filterType, value } = precondition
        switch (filterType) {
          case FilterTypeEnum.PROVIDER:
            filterQueryParts.push(
              Prisma.sql` AND i."provider"::TEXT = ${value[0]}`,
            )
            break
          case FilterTypeEnum.INTEGRATION_ID:
            filterQueryParts.push(
              Prisma.sql` AND i.id IN (${Prisma.join(value)})`,
            )
            break
          case FilterTypeEnum.RI_STATUS:
            filterQueryParts.push(
              Prisma.sql` AND r."status" IN (${Prisma.join(value)})`,
            )
            break
          default:
            break
        }
      }
    }
    const filterQuery = Prisma.sql`${Prisma.join(filterQueryParts)}`

    const query = Prisma.sql`
      SELECT
        r."serviceName"
      FROM
        cloud_provider_driver.reservation AS r
      LEFT JOIN cloud_provider_driver.integration AS i
        ON r."integrationId" = i.id
      ${Prisma.sql([orgQuery.join])}
      WHERE
        ${Prisma.sql([orgQuery.where])}
        AND i."isDeleted" = FALSE
        AND r."isDeleted" = FALSE
        ${filterQuery}
      GROUP BY r."serviceName"
    `
    try {
      const dataFilter = await this.prisma
        // .connectSlaveDB()
        .$queryRaw<
          {
            serviceName: string
          }[]
        >(query)
      const result = dataFilter.map((item) => ({
        label: item.serviceName,
        value: item.serviceName,
      }))
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listRiSpFilter(
    orgId: number,
    type: FilterTypeEnum,
    filter?: PreConditionFilter,
  ): Promise<DataFilterType[]> {
    let partialFilterQuery = ''
    const { filterType, value } = filter || {}

    let provider = CloudProvider.AWS
    if (filterType && filterType === FilterTypeEnum.PROVIDER) {
      provider = value[0]
    }

    const riFilters = [
      FilterTypeEnum.RI_INSTANCE_TYPE,
      FilterTypeEnum.RI_SERVICE,
      FilterTypeEnum.RI_STATUS,
    ]

    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)
    if (riFilters.includes(type)) {
      partialFilterQuery = `
      cloud_provider_driver.reservation as r
        LEFT JOIN
          cloud_provider_driver.integration i
          ON r."integrationId" = i.id
        ${orgQuery.join}
        ${
          type === FilterTypeEnum.RI_STATUS
            ? `
        LEFT JOIN
          cloud_provider_driver.reservations_utilization_daily rud
          ON rud."reservationId" = r.id
        `
            : ''
        }
          WHERE
          ${orgQuery.where}
          AND i."isDeleted" = FALSE
          AND r."isDeleted" = FALSE
      `
      if (provider === CloudProvider.AZURE) {
        partialFilterQuery = `
      cloud_provider_driver.reservation as r
        LEFT JOIN
          cloud_provider_driver.integration i
          ON r."integrationId" = i.id
        ${orgQuery.join}
        WHERE
          ${orgQuery.where}
          AND i."provider"='${provider}'
          AND i."isDeleted" = FALSE
          AND r."isDeleted" = FALSE
      `
      }
    }
    const spFilters = [
      FilterTypeEnum.SP_INSTANCE_TYPE,
      FilterTypeEnum.SP_STATUS,
      FilterTypeEnum.SP_TYPE,
    ]
    if (spFilters.includes(type)) {
      partialFilterQuery = `
      cloud_provider_driver.savings_plan as sp
      LEFT JOIN
        cloud_provider_driver.integration i
        ON sp."integrationId" = i.id
      ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND i."isDeleted" = FALSE
        AND sp."isDeleted" = FALSE
      `
    }

    const convertFilter = {
      [FilterTypeEnum.RI_INSTANCE_TYPE]: {
        field: `r."instanceType"`,
        key: 'instanceType',
      },
      [FilterTypeEnum.RI_SERVICE]: {
        field: `r."serviceName"`,
        key: 'serviceName',
      },
      [FilterTypeEnum.RI_STATUS]: {
        field:
          provider === CloudProvider.AZURE
            ? `r."subscriptionStatus"`
            : `rud."status"`,
        key: 'status',
      },
      [FilterTypeEnum.SP_INSTANCE_TYPE]: {
        field: `sp."instanceFamily"`,
        key: 'instanceFamily',
      },
      [FilterTypeEnum.SP_TYPE]: {
        field: `sp."type"`,
        key: 'type',
      },
      [FilterTypeEnum.SP_STATUS]: {
        field: `sp."state"`,
        key: 'state',
      },
    }

    const field = Prisma.sql([convertFilter[type].field])
    const table = Prisma.sql([partialFilterQuery])
    let filterQuery = Prisma.sql`
        SELECT ${field} FROM ${table} GROUP BY ${field}
            `
    if (provider === CloudProvider.AZURE) {
      filterQuery = Prisma.sql`
        SELECT ${field} as status FROM ${table} WHERE r. GROUP BY ${field}
            `
    }

    try {
      const dataFilter = await this.prisma
        // .connectSlaveDB()
        .$queryRaw<Record<string, string>[]>(filterQuery)
      const result = []
      dataFilter.map((item) => {
        const value: string = item[convertFilter[type].key]

        if (!isEmpty(value)) {
          const convertLabel = value
            .split(' ')
            .map((str: string) => {
              const tempStr =
                str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
              return tempStr
            })
            .join(' ')

          result.push({
            label: convertLabel,
            value,
          })
        }
      })
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listBudgetFilter(orgId: number, type: FilterTypeEnum) {
    let filterQuery = Prisma.empty
    const commonConditionQuery = Prisma.sql`
      b."orgId" = ${orgId} AND
      b."isDeleted" = FALSE
    `
    if (type === FilterTypeEnum.BUDGET_PERSPECTIVE) {
      filterQuery = Prisma.sql`
        SELECT
        p."name" AS "label",
        p."id" AS "value"
        FROM
          platform_iam."Product" p
        LEFT JOIN
          platform_budget."BudgetScopeFilter" bsf
        ON
          bsf."operator" = 'IS' AND
          (
            bsf."type"::TEXT = 'PRODUCT' OR
            bsf."type"::TEXT = 'CUSTOMER' OR
            bsf."type"::TEXT = 'PERSPECTIVE'
          )
          AND
          p.id = (bsf."values"->> 0)::INT
        LEFT JOIN
          platform_budget."BudgetScope" bs
        ON
          bsf."scopeId" = bs.id
        LEFT JOIN
          platform_budget."Budget" b
        ON
          bs."budgetId" = b.id
        WHERE
          ${commonConditionQuery}
          AND p."name" IS NOT NULL
          AND p."organizationId" = ${orgId}
          AND p."isDeleted" = FALSE
        GROUP BY p."id"
      `
    }
    if (type === FilterTypeEnum.BUDGET_OWNERS) {
      filterQuery = Prisma.sql`
        SELECT
          u."name" AS "label",
          u."id" AS "value"
        FROM
          platform_iam."User" AS u
        LEFT JOIN
          platform_budget."BudgetOwnerMapping" bom
        ON
          u.id = bom."userId"
        LEFT JOIN
          platform_budget."Budget" b
        ON
          bom."budgetId" = b.id
        WHERE
          ${commonConditionQuery}
          AND u."isDeleted" = FALSE
        GROUP BY u."id"
      `
    }
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    if (type === FilterTypeEnum.BUDGET_ACCOUNT) {
      filterQuery = Prisma.sql`
        SELECT
        i."name" AS "label",
        i."id" AS "value"
        FROM cloud_provider_driver.integration i
          ${orgQuery.join}
          LEFT JOIN platform_budget."BudgetScopeFilter" bsf
            ON bsf."operator" = 'IS'
              AND bsf."type"::TEXT = 'ACCOUNT'
              AND i.id = (bsf."values"->> 0)::INT
          LEFT JOIN platform_budget."BudgetScope" bs
            ON bsf."scopeId" = bs.id
          LEFT JOIN platform_budget."Budget" b
            ON bs."budgetId" = b.id
        WHERE
          ${commonConditionQuery}
          AND ${orgQuery.where}
          AND i."isDeleted" = FALSE
          AND i."status" = 'ACTIVE'
        GROUP BY i."id"
      `
    }
    if (type === FilterTypeEnum.BUDGET_PROVIDER) {
      filterQuery = Prisma.sql`
        SELECT
        i.provider::TEXT AS "label",
        i.provider::TEXT AS "value"
        FROM cloud_provider_driver.integration i
          ${orgQuery.join}
          LEFT JOIN platform_budget."BudgetScopeFilter" bsf
            ON bsf."operator" = 'IS'
              AND bsf."type"::TEXT = 'PROVIDER'
              AND i.provider::TEXT = (bsf."values"->> 0)::TEXT
          LEFT JOIN platform_budget."BudgetScope" bs
            ON bsf."scopeId" = bs.id
          LEFT JOIN platform_budget."Budget" b
            ON bs."budgetId" = b.id
        WHERE
          ${commonConditionQuery}
          AND ${orgQuery.where}
          AND i."isDeleted" = FALSE
          AND i."status" = 'ACTIVE'
        GROUP BY i.provider
      `
    }

    const isCombinationType = [
      FilterTypeEnum.BUDGET_PERIOD,
      FilterTypeEnum.BUDGET_TYPE,
      FilterTypeEnum.BUDGET_STATUS,
    ].includes(type)

    if (isCombinationType) {
      const fieldSelected = {
        [FilterTypeEnum.BUDGET_PERIOD]: 'frequency',
        [FilterTypeEnum.BUDGET_TYPE]: 'type',
        [FilterTypeEnum.BUDGET_STATUS]: 'status',
      }
      filterQuery = Prisma.sql`
        SELECT
          ${Prisma.sql([`DISTINCT(b."${fieldSelected[type]}") AS "value"`])}
        FROM
          platform_budget."Budget" b
        WHERE
          ${commonConditionQuery}
      `
    }
    try {
      const dataFilter = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Record<string, string>[]>(filterQuery)

      return dataFilter.map((item) => ({
        label: isCombinationType
          ? item.value
              .split(' ')
              .map((str: string) => {
                const tempStr =
                  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
                return tempStr
              })
              .join(' ')
          : item.label || item.value,
        value: item.value,
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listDynamicPerspectiveOwners(
    orgId: number,
  ): Promise<Array<DataFilterType>> {
    const hierarchyOwnersQuery = Prisma.sql`
        SELECT u.id AS "value", u."name" AS "label"
        FROM platform_iam."User" u
        JOIN platform_iam."_hierarchyOwners" ho
        ON ho."B" = u.id
        RIGHT JOIN platform_iam."PerspectiveHierarchy" ph
        ON ho."A" = ph.id
        WHERE ph."isDeleted" = FALSE
        AND ph."organizationId" = ${orgId}
        AND u."isDeleted" = FALSE
        GROUP BY
        u.id, u.name
      `
    const productOwnersQuery = Prisma.sql`
        SELECT u.id AS "value", u."name" AS "label"
        FROM platform_iam."User" u
        JOIN platform_iam."_BusinessOwnersProducts" bop
        ON bop."B" = u.id
        LEFT JOIN platform_iam."Product" p
        ON bop."A" = p.id
        WHERE p."isDeleted" = FALSE
        AND p."organizationId" = ${orgId}
        AND u."isDeleted" = FALSE
        GROUP BY
        u.id, u.name
      `

    const csOwnersQuery = Prisma.sql`
        SELECT u.id AS "value", u."name" AS "label"
        FROM platform_iam."User" u
        JOIN platform_iam."_BusinessOwnersCommonService" bocs
        ON bocs."B" = u.id
        LEFT JOIN platform_iam."CommonService" cs
        ON bocs."A" = cs.id
        WHERE cs."isDeleted" = FALSE
        AND cs."organizationId" = 2
        AND u."isDeleted" = FALSE
        GROUP BY
        u.id, u.name
      `

    const query = Prisma.sql`
      ${hierarchyOwnersQuery}
      UNION
      ${productOwnersQuery}
      UNION
      ${csOwnersQuery}
      `

    const nodes = await this.prisma
      .connectSlaveDB()
      .$queryRaw<DataFilterType[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
    return nodes || []
  }

  private async listEntityCategory(orgId: number): Promise<DataFilterType[]> {
    // we have some common categories used by all orgs, so they have orgId = 0
    const query = Prisma.sql`
      SELECT
        pc.id AS "value",
        pc."name"  AS "label"
      FROM
        platform_iam."PerspectiveCategory" pc
      WHERE
        pc."organizationId" IN (${orgId}, 0)
        AND pc."isDeleted" = FALSE
        GROUP BY
        pc.id, pc."name"
    `

    const nodes = await this.prisma
      .connectSlaveDB()
      .$queryRaw<DataFilterType[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return nodes || []
  }

  private async listCommonServiceCategory(
    orgId: number,
  ): Promise<DataFilterType[]> {
    // we have some common categories used by all orgs, so they have orgId = 0
    const query = Prisma.sql`
      SELECT
        csc.id AS "value",
        csc."name"  AS "label"
      FROM
        platform_iam."CommonServiceCategory" csc
      WHERE csc."isDeleted" = FALSE
        AND csc."organizationId" IN (${orgId}, 0)
        GROUP BY
        csc.id, csc."name"
    `

    const nodes = await this.prisma
      .connectSlaveDB()
      .$queryRaw<DataFilterType[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return nodes || []
  }

  private async listCreditConfigType(orgId: number): Promise<DataFilterType[]> {
    try {
      const itemsDistinct = await this.prisma.creditDiscount.findMany({
        distinct: ['configType'],
        where: {
          orgId,
        },
      })
      return itemsDistinct.map((item): DataFilterType => {
        return {
          label:
            item.configType === PerspectiveDiscountConfigType.BY_VALUE
              ? 'Custom'
              : 'By Cost Share',
          value: item.configType,
        }
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listCreditType(orgId: number): Promise<DataFilterType[]> {
    try {
      const itemsDistinct = await this.prisma.creditDiscount.findMany({
        distinct: ['type'],
        where: {
          orgId,
        },
      })
      return itemsDistinct.map((item): DataFilterType => {
        const label =
          CreditDiscountTypeLabel[item.type] ||
          StringUtils.convertEnumValueToLabel(item.type)
        return {
          label: label,
          value: item.type,
        }
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getIntegrationsBelongPerspectiveOrTenant(
    orgId: number,
    perspectiveId: number,
  ): Promise<Array<DataFilterType>> {
    const query = Prisma.sql`
      SELECT
        i.id AS "value",
        i.name AS "label"
      FROM
        cloud_provider_driver.integration i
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
        cloud_provider_driver.product_mapping pm
      ON
        pm."resourceDataId" = rd.id
      LEFT JOIN
        platform_iam."Product"
      ON
        platform_iam."Product".id = pm."productId"
      WHERE
        i."orgId" = ${orgId}
        AND i.status = 'ACTIVE'
        AND ji."isDeleted" = FALSE
        AND rd."isDeleted" = FALSE
        AND pm."productId" = ${perspectiveId}
      GROUP BY
        i.id, i.name
    `
    const integrations = this.prisma
      .connectSlaveDB()
      .$queryRaw<DataFilterType[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
    return integrations
  }

  private async listLookerReportCategory(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const itemsDistinct = await this.prisma.lookerDashboard.findMany({
        distinct: ['category'],
        where: {
          LookerReport: {
            orgId,
          },
        },
        include: { LookerReport: true },
      })
      return itemsDistinct.map((item): DataFilterType => {
        return {
          label: LookerReportCategoryLabel[item.category],
          value: item.category,
        }
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listLookerReportType(orgId: number): Promise<DataFilterType[]> {
    try {
      const itemsDistinct = await this.prisma.lookerDashboard.findMany({
        distinct: ['type'],
        where: {
          LookerReport: {
            orgId,
          },
        },
        include: { LookerReport: true },
      })
      return itemsDistinct.map((item): DataFilterType => {
        return {
          label: LookerReportTypeLabel[item.type],
          value: item.type,
        }
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listCombinedReportLookerCategory(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const query = Prisma.sql`
      SELECT DISTINCT
        cr."category"
      FROM
        "cloud_provider_driver"."view_combined_report_looker_data" cr
      WHERE
        cr."isDeleted" = FALSE
        AND cr."orgId" = ${orgId}
      `

      const categories = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Record<string, string>[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return categories.map((item): DataFilterType => {
        return {
          label: CombinedReportLookerCategoryLabel[item.category],
          value: item.category,
        }
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listCombinedReportLookerType(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const query = Prisma.sql`
      SELECT DISTINCT
        cr."type"
      FROM
        "cloud_provider_driver"."view_combined_report_looker_data" cr
      WHERE
        cr."isDeleted" = FALSE
        AND cr."orgId" = ${orgId}
      `

      const types = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Record<string, string>[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return types.map((item): DataFilterType => {
        return {
          label: CombinedReportLookerTypeLabel[item.type],
          value: item.type,
        }
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listClusterName(orgId: number) {
    try {
      const clusters = await this.prisma.container.findMany({
        where: {
          isDeleted: false,
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: {
                isDeleted: false,
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              },
            },
          },
        },
        select: {
          name: true,
        },
      })
      const results = clusters.map((cluster) => ({
        label: cluster.name,
        value: cluster.name,
        type: null,
      }))
      return results
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listPvStatus() {
    try {
      const query = Prisma.sql`
      SELECT DISTINCT
        cpv."resourceState"
      FROM
        "cloud_provider_driver"."container_persistent_volume" cpv
      WHERE
        cpv."isDeleted" = FALSE
      `
      const allStatus = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Record<string, string>[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      const results = allStatus.map((status) => ({
        label: status.resourceState,
        value: status.resourceState,
        type: null,
      }))

      return results
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listPvcStatus() {
    try {
      const query = Prisma.sql`
      SELECT DISTINCT
        cpv."resourceState"
      FROM
        "cloud_provider_driver"."container_persistent_volume_claim" cpv
      WHERE
        cpv."isDeleted" = FALSE
      `
      const allPvcStatus = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Record<string, string>[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      const results = allPvcStatus.map((status) => ({
        label: this.checkResourceState(status.resourceState),
        value: this.checkResourceState(status.resourceState),
        type: null,
      }))

      return results
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  checkResourceState(resourceState: string) {
    return resourceState === ResourceState.BOUND
      ? ResourceState.CLAIMED
      : ResourceState.UNCLAIMED
  }

  private async listLineItemFilterByColumnName(
    orgId: number,
    columnName: Prisma.AwsCostAndUsageScalarFieldEnum,
  ): Promise<DataFilterType[]> {
    try {
      const curIntegrations = await this.prisma.integration.findMany({
        where: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          status: 'ACTIVE',
          integrationType: IntegrationType.MASTER,
        },
        select: {
          id: true,
        },
      })
      const items = await this.prisma.awsCostAndUsage.findMany({
        distinct: [columnName],
        where: {
          pullFromIntegrationId: {
            in: curIntegrations.map((integration) => integration.id),
          },
          [columnName]: {
            not: null,
          },
        },
        select: {
          [columnName]: true,
        },
      })

      return items.map((item) => ({
        label: item[columnName],
        value: item[columnName],
      }))
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listOrgPerspectives(orgId: number): Promise<DataFilterType[]> {
    try {
      const orgPerspectiveQuery = Prisma.sql`
        SELECT id, name
        FROM platform_iam."PerspectiveHierarchy"
        WHERE "isDeleted" = FALSE
        AND "organizationId" = ${orgId};
      `

      const listOrgPerspectiveQuery = await this.prisma
        .connectSlaveDB()
        .$queryRaw<{ id: number; name: string }[]>(orgPerspectiveQuery)

      return listOrgPerspectiveQuery.map((perspectiveHierarchy) => ({
        label: perspectiveHierarchy.name,
        value: perspectiveHierarchy.id,
      }))
    } catch (error) {
      this.logger.error(`Error when listing org perspectives: ${error}`)
      throw new InternalServerErrorException(
        error,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listEntityPerspectives(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const entityPerspectiveQuery = Prisma.sql`
        SELECT id, name
        FROM platform_iam."Product"
        WHERE "isDeleted" = FALSE
        AND "organizationId" = ${orgId};
      `

      const listEntityPerspectiveQuery = await this.prisma
        .connectSlaveDB()
        .$queryRaw<{ id: number; name: string }[]>(entityPerspectiveQuery)

      return listEntityPerspectiveQuery.map((perspectiveHierarchy) => ({
        label: perspectiveHierarchy.name,
        value: perspectiveHierarchy.id,
      }))
    } catch (error) {
      this.logger.error(`Error when listing entities: ${error}`)
      throw new InternalServerErrorException(
        error,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listEntityPerspectiveOwners(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const entityPerspectiveOwnersQuery = Prisma.sql`
        SELECT u.id AS "value", u."name" AS "label"
        FROM platform_iam."User" u
        JOIN platform_iam."_BusinessOwnersProducts" bop
        ON bop."B" = u.id
        LEFT JOIN platform_iam."Product" p
        ON bop."A" = p.id
        WHERE p."isDeleted" = FALSE
        AND p."organizationId" = ${orgId}
        AND u."isDeleted" = FALSE
        GROUP BY
        u.id, u.name
      `

      const entityPerspectiveOwnersResult = await this.prisma
        .connectSlaveDB()
        .$queryRaw<{ value: number; label: string }[]>(
          entityPerspectiveOwnersQuery,
        )

      return entityPerspectiveOwnersResult
    } catch (error) {
      this.logger.error(`Error when listing entity owners: ${error}`)
      throw new InternalServerErrorException(
        error,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async listOrganizationalPerspectiveOwners(
    orgId: number,
  ): Promise<DataFilterType[]> {
    try {
      const orgPerspectiveOwnersQuery = Prisma.sql`
        SELECT u.id AS "value", u."name" AS "label"
        FROM platform_iam."User" u
        JOIN platform_iam."_hierarchyOwners" ho
        ON ho."B" = u.id
        RIGHT JOIN platform_iam."PerspectiveHierarchy" ph
        ON ho."A" = ph.id
        WHERE ph."isDeleted" = FALSE
        AND ph."organizationId" = ${orgId}
        AND u."isDeleted" = FALSE
        GROUP BY
        u.id, u.name
      `

      const orgPerspectiveOwnersResult = await this.prisma
        .connectSlaveDB()
        .$queryRaw<{ value: number; label: string }[]>(
          orgPerspectiveOwnersQuery,
        )

      return orgPerspectiveOwnersResult
    } catch (error) {
      this.logger.error(`Error when listing org owners: ${error}`)
      throw new InternalServerErrorException(
        error,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }
}
