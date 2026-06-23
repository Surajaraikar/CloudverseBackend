import { Injectable, Logger } from '@nestjs/common'
import { Prisma, CloudProvider, ProductAssetType } from '@prisma/client'
import moment from 'moment'

import { PrismaService } from '@modules/prisma/prisma.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { CACHE_LIST_INTEGRATIONS } from '@common/constants/redis-cache-key.constants'
import RedisCacheUtils from '@utils/redis-cache.utils'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { DateRange } from '@common/entities/date-range.entity'
import { ProductMapping } from '@generated/prisma-nestjs-graphql/product-mapping/product-mapping.model'

export const COMMON_SERVICE_MAPPING_MODEL = 'commonServiceMapping'
export const COMMON_SERVICE_NAMESPACE_MAPPING_MODEL =
  'commonServiceNamespaceMapping'
export const COMMON_SERVICE_POD_MAPPING_MODEL = 'commonServicePodMapping'

export const PRODUCT_MAPPING_MODEL = 'productMapping'
export const PRODUCT_NAMESPACE_MAPPING_MODEL = 'productNamespaceMapping'
export const PRODUCT_POD_MAPPING_MODEL = 'productPodMapping'
export const PRODUCT_COMMON_SERVICE_MAPPING_MODEL =
  'productCommonServiceMapping'

const SNAPSHOT_COMMON_SERVICE_MAPPING_MODEL = 'snapshotCommonService'
const SNAPSHOT_COMMON_SERVICE_NAMESPACE_MAPPING_MODEL =
  'snapshotCommonServiceNamespace'
const SNAPSHOT_COMMON_SERVICE_POD_MAPPING_MODEL = 'snapshotCommonServicePod'

const SNAPSHOT_PRODUCT_MAPPING_MODEL = 'snapshotProductMapping'
const SNAPSHOT_PRODUCT_NAMESPACE_MAPPING_MODEL =
  'snapshotProductNamespaceMapping'
const SNAPSHOT_PRODUCT_POD_MAPPING_MODEL = 'snapshotProductPodMapping'
const SNAPSHOT_PRODUCT_COMMON_SERVICE_MAPPING_MODEL =
  'snapshotProductCommonServiceMapping'

@Injectable()
export class SharedService {
  private readonly logger = new Logger(SharedService.name)
  constructor(
    private readonly prisma: PrismaService,
    private readonly redisCacheService: RedisCacheService,
  ) {}
  private static readonly MAX_INSERT_RECORDS = 100000
  private readonly COST_HISTORICAL_MONTH = 6

  public readonly formatLabel = {
    [CostAnalyticCategoryEnum.COMPUTE]: 'Compute',
    [CostAnalyticCategoryEnum.COMPUTE_ENGINE]: 'Compute Engine',
    [CostAnalyticCategoryEnum.VIRTUAL_MACHINE]: 'Virtual Machine',
    [CostAnalyticCategoryEnum.STORAGE]: 'Storage',
    [CostAnalyticCategoryEnum.NETWORK]: 'Network',
    [CostAnalyticCategoryEnum.LOAD_BALANCER]: 'Load Balancer',
    [CostAnalyticCategoryEnum.ARCHIVE_STORAGE]: 'Archive Storage',
    [CostAnalyticCategoryEnum.FILE_STORAGE]: 'File Storage',
    [CostAnalyticCategoryEnum.DYNAMO_DB]: 'Dynamo DB',
    [CostAnalyticCategoryEnum.BIG_QUERY]: 'Big Query',
    [CostAnalyticCategoryEnum.OBJECT_STORAGE]: 'Object Storage',
    [CostAnalyticCategoryEnum.NETWORK_INTERFACE]: 'Network Interface',
    [CostAnalyticCategoryEnum.GLOBAL_ADDRESS]: 'Global Address',
    [CostAnalyticCategoryEnum.PUBLIC_DNS]: 'Public DNS',
    [CostAnalyticCategoryEnum.PRIVATE_DNS]: 'Private DNS',
    [CostAnalyticCategoryEnum.SQL_DATABASE]: 'SQL Database',
    [CostAnalyticCategoryEnum.PUBSUB]: 'Pub Sub',
    [CostAnalyticCategoryEnum.ECS_EKS]: 'ECS/EKS',
    [CostAnalyticCategoryEnum.GKE]: 'GKE',
    [CostAnalyticCategoryEnum.AKS]: 'AKS',
    [CostAnalyticCategoryEnum.CLUSTER]: 'Cluster',
    [CostAnalyticCategoryEnum.CLOUD_FRONT]: 'Cloud Front',
    [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_LIVE]: 'Elemental Media Live',
    [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_TAILOR]: 'Elemental Media Tailor',
    [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_CONNECT]:
      'Elemental Media Connect',
    [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_STORE]: 'Elemental Media Store',
    [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_PACKAGE]:
      'Elemental Media Package',
  }

  async snapshotPerspectiveMappingDaily(
    orgId: number,
    perspectiveModel: string,
    isSyncHistory = false,
    ids?: number[],
    dateRange?: DateRange,
  ) {
    let modelName: string
    let query:
      | Prisma.CommonServiceMappingFindManyArgs
      | Prisma.CommonServiceNamespaceMappingFindManyArgs
      | Prisma.CommonServicePodMappingFindManyArgs
      | Prisma.ProductMappingFindManyArgs
      | Prisma.ProductNamespaceMappingFindManyArgs
      | Prisma.ProductPodMappingFindManyArgs
      | Prisma.ProductCommonServiceMappingFindManyArgs

    switch (perspectiveModel) {
      case COMMON_SERVICE_MAPPING_MODEL: {
        modelName = COMMON_SERVICE_MAPPING_MODEL
        query = {
          select: {
            commonServiceId: true,
            orgId: true,
            commonServiceName: true,
            resourceDataId: true,
          },
          where: {
            orgId,
            isDeleted: false,
            commonServiceId: ids?.length ? { in: ids } : undefined,
          },
        } as Prisma.CommonServiceMappingFindManyArgs
        break
      }

      case COMMON_SERVICE_NAMESPACE_MAPPING_MODEL: {
        modelName = COMMON_SERVICE_NAMESPACE_MAPPING_MODEL
        query = {
          select: {
            commonServiceId: true,
            orgId: true,
            commonServiceName: true,
            namespaceId: true,
          },
          where: {
            orgId,
            isDeleted: false,
            commonServiceId: ids?.length ? { in: ids } : undefined,
          },
        } as Prisma.CommonServiceNamespaceMappingFindManyArgs
        break
      }

      case COMMON_SERVICE_POD_MAPPING_MODEL: {
        modelName = COMMON_SERVICE_POD_MAPPING_MODEL
        query = {
          select: {
            commonServiceId: true,
            orgId: true,
            commonServiceName: true,
            podId: true,
          },
          where: {
            orgId,
            isDeleted: false,
            commonServiceId: ids?.length ? { in: ids } : undefined,
          },
        } as Prisma.CommonServicePodMappingFindManyArgs
        break
      }

      case PRODUCT_MAPPING_MODEL: {
        modelName = PRODUCT_MAPPING_MODEL
        query = {
          select: {
            productId: true,
            orgId: true,
            productName: true,
            resourceDataId: true,
            percentValue: true,
          },
          where: {
            isDeleted: false,
            orgId,
            productId: ids?.length ? { in: ids } : undefined,
          },
        } as Prisma.ProductMappingFindManyArgs
        break
      }

      case PRODUCT_NAMESPACE_MAPPING_MODEL: {
        modelName = PRODUCT_NAMESPACE_MAPPING_MODEL
        query = {
          select: {
            productId: true,
            orgId: true,
            namespaceId: true,
            percentValue: true,
          },
          where: {
            orgId,
            isDeleted: false,
            productId: ids?.length ? { in: ids } : undefined,
          },
        } as Prisma.ProductNamespaceMappingFindManyArgs
        break
      }

      case PRODUCT_POD_MAPPING_MODEL: {
        modelName = PRODUCT_POD_MAPPING_MODEL
        query = {
          select: {
            productId: true,
            orgId: true,
            podId: true,
            percentValue: true,
          },
          where: {
            orgId,
            isDeleted: false,
            productId: ids?.length ? { in: ids } : undefined,
          },
        } as Prisma.ProductPodMappingFindManyArgs
        break
      }

      case PRODUCT_COMMON_SERVICE_MAPPING_MODEL: {
        modelName = PRODUCT_COMMON_SERVICE_MAPPING_MODEL
        query = {
          select: {
            id: true,
            percentValue: true,
          },
          where: {
            orgId,
            isDeleted: false,
            productId: ids?.length ? { in: ids } : undefined,
          },
        } as Prisma.ProductCommonServiceMappingFindManyArgs
        break
      }

      default: {
        this.logger.warn('Wrong perspective model')
        return
      }
    }

    const perspectives = await this.prisma[modelName].findMany(query)

    if (!perspectives?.length) {
      this.logger.warn(
        `No perspectives need to snapshot for model: ${modelName}}`,
      )
      return
    }

    let fromDate = moment.utc().startOf('month').toDate()
    const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
    if (moment.utc().date() === 1) {
      // avoid job run on first day of month
      fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
    }
    let date = dateRange?.from || fromDate
    const endDate =
      dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

    if (isSyncHistory) {
      date = moment
        .utc()
        .subtract(this.COST_HISTORICAL_MONTH, 'months')
        .startOf('month')
        .toDate()
    }
    let snapshotModel: string
    let dataFn: (perspectives: any[], date: Date) => any[]

    let data:
      | Prisma.SnapshotCommonServiceCreateManyInput[]
      | Prisma.SnapshotCommonServiceNamespaceCreateManyInput[]
      | Prisma.SnapshotCommonServicePodCreateManyInput[]
      | Prisma.SnapshotProductMappingCreateManyInput[]
      | Prisma.SnapshotProductNamespaceMappingCreateManyInput[]
      | Prisma.SnapshotProductPodMappingCreateManyInput[]
      | Prisma.SnapshotProductCommonServiceMappingCreateManyInput[] = []

    const productMappings = await this.prisma.productMapping.findMany({
      where: {
        assetType: ProductAssetType.ALLOCATED,
        orgId: orgId,
        productId: ids?.length ? { in: ids } : undefined,
      },
    })

    switch (perspectiveModel) {
      case COMMON_SERVICE_MAPPING_MODEL: {
        snapshotModel = SNAPSHOT_COMMON_SERVICE_MAPPING_MODEL

        dataFn = (
          perspectives: Prisma.SnapshotCommonServiceCreateManyInput[],
          date: Date,
        ) =>
          perspectives.map(
            (i): Prisma.SnapshotCommonServiceCreateManyInput => ({
              date,
              commonServiceId: i.commonServiceId,
              commonServiceName: i.commonServiceName || '',
              resourceDataId: i.resourceDataId,
              orgId: i.orgId,
            }),
          )

        break
      }

      case COMMON_SERVICE_NAMESPACE_MAPPING_MODEL: {
        snapshotModel = SNAPSHOT_COMMON_SERVICE_NAMESPACE_MAPPING_MODEL

        dataFn = (
          perspectives: Prisma.SnapshotCommonServiceNamespaceCreateManyInput[],
          date: Date,
        ) =>
          perspectives.map(
            (i): Prisma.SnapshotCommonServiceNamespaceCreateManyInput => ({
              date,
              commonServiceId: i.commonServiceId,
              commonServiceName: i.commonServiceName || '',
              orgId: i.orgId,
              namespaceId: i.namespaceId,
            }),
          )

        break
      }

      case COMMON_SERVICE_POD_MAPPING_MODEL: {
        snapshotModel = SNAPSHOT_COMMON_SERVICE_POD_MAPPING_MODEL

        dataFn = (
          perspectives: Prisma.SnapshotCommonServicePodCreateManyInput[],
          date: Date,
        ) =>
          perspectives.map(
            (i): Prisma.SnapshotCommonServicePodCreateManyInput => ({
              date,
              commonServiceId: i.commonServiceId,
              commonServiceName: i.commonServiceName || '',
              orgId: i.orgId,
              podId: i.podId,
            }),
          )

        break
      }

      case PRODUCT_MAPPING_MODEL: {
        snapshotModel = SNAPSHOT_PRODUCT_MAPPING_MODEL
        dataFn = (
          perspectives: Prisma.ProductMappingCreateManyInput[],
          date: Date,
        ) => {
          const excludedMappings = perspectives.filter(
            (mapping) =>
              !productMappings.some(
                (item) => item.resourceDataId === mapping.resourceDataId,
              ),
          )
          const transformedMappings = excludedMappings.map(
            (i): Prisma.SnapshotProductMappingCreateManyInput => ({
              date,
              productId: i.productId,
              productName: i.productName || '',
              resourceDataId: i.resourceDataId,
              percentValue: i.percentValue,
            }),
          )
          return transformedMappings
        }
        break
      }

      case PRODUCT_NAMESPACE_MAPPING_MODEL: {
        snapshotModel = SNAPSHOT_PRODUCT_NAMESPACE_MAPPING_MODEL

        dataFn = (
          perspectives: Prisma.SnapshotProductNamespaceMappingCreateManyInput[],
          date: Date,
        ) =>
          perspectives.map(
            (i): Prisma.SnapshotProductNamespaceMappingCreateManyInput => ({
              date,
              productId: i.productId,
              namespaceId: i.namespaceId,
              percentValue: i.percentValue,
            }),
          )

        break
      }

      case PRODUCT_POD_MAPPING_MODEL: {
        snapshotModel = SNAPSHOT_PRODUCT_POD_MAPPING_MODEL

        dataFn = (
          perspectives: Prisma.SnapshotProductPodMappingCreateManyInput[],
          date: Date,
        ) =>
          perspectives.map(
            (i): Prisma.SnapshotProductPodMappingCreateManyInput => ({
              date,
              productId: i.productId,
              podId: i.podId,
              percentValue: i.percentValue,
            }),
          )

        break
      }

      case PRODUCT_COMMON_SERVICE_MAPPING_MODEL: {
        snapshotModel = SNAPSHOT_PRODUCT_COMMON_SERVICE_MAPPING_MODEL

        dataFn = (
          perspectives: Prisma.SnapshotProductCommonServiceMappingCreateManyInput[],
          date: Date,
        ) =>
          perspectives.map(
            (i): Prisma.SnapshotProductCommonServiceMappingCreateManyInput => ({
              date,
              percentValue: i.percentValue,
              mappingId: i.id,
            }),
          )

        break
      }

      default:
        this.logger.warn('Snapshot wrong perspective model')
        return
    }

    while (date <= endDate) {
      data = [...dataFn(perspectives, date)]

      await this.prisma[snapshotModel].createMany({
        data,
        skipDuplicates: true,
      })

      date = moment.utc(date).add(1, 'day').toDate()
    }
    let historicalAllocateData: Prisma.SnapshotProductMappingCreateManyInput[] =
      []
    for (const productMapping of productMappings) {
      const dataFromAllocateDayToPresent =
        this.getDataFromAllocateDayToPresent(productMapping)
      historicalAllocateData = historicalAllocateData.concat(
        dataFromAllocateDayToPresent,
      )
    }
    await this.prisma.snapshotProductMapping.createMany({
      data: historicalAllocateData,
      skipDuplicates: true,
    })
  }

  getDataFromAllocateDayToPresent(productMapping: ProductMapping) {
    const allocateDate = moment(productMapping.createdAt)
    const end = moment().utc()
    const data: Prisma.SnapshotProductMappingCreateManyInput[] = []
    while (allocateDate <= end) {
      const transformedData: Prisma.SnapshotProductMappingCreateManyInput = {
        date: moment(allocateDate).toDate(),
        productId: productMapping.productId,
        productName: productMapping.productName || '',
        resourceDataId: productMapping.resourceDataId,
        percentValue: productMapping.percentValue,
      }
      data.push(transformedData)
      allocateDate.add(1, 'day')
    }
    return data
  }

  transformCategoryNameQuery() {
    return Prisma.sql`
      CASE
        WHEN ac.name = 'AWS Cloudfront Distribution' THEN 'Distribution'
        WHEN ac.name = 'BigQuery Table' THEN 'Tables'
        WHEN ac.name = 'DynamoDB Table' THEN 'Tables'
        WHEN ac.name = 'ECS Cluster' THEN (
          CASE
            WHEN ac.category = 'ECS,EKS' THEN 'ECS'
            ELSE ac.category
          END
        )
        WHEN ac.name = 'Kubernetes Cluster' THEN (
          CASE
            WHEN ac.category = 'ECS,EKS' THEN 'EKS'
            ELSE ac.category
          END
        )
        WHEN ac.name = 'AWS Elemental MediaConnect Flow' THEN 'Flows'
        WHEN ac.name = 'AWS Elemental MediaLive Channel' THEN 'Channels'
        WHEN ac.name = 'Load Balancer Application' THEN 'Applications'
        WHEN ac.name = 'Load Balancer Network' THEN 'Networks'
        WHEN ac.name = 'Mediapackage Channel' THEN 'Channels'
        WHEN ac.name = 'RDS DB Instance' THEN 'Instances'
        WHEN ac.name = 'Object Storage' THEN 'Objects'
        WHEN ac.name = 'File Storage' THEN 'Files'
        WHEN ac.name = 'Volume' THEN 'Volumes'
        WHEN ac.name = 'Instance' THEN 'Instances'
        WHEN ac.name = 'Snapshot' THEN 'Snapshots'
        WHEN ac.name = 'Subnet' THEN 'Subnets'
        WHEN ac.name = 'Load Balancer' THEN 'Load Balancers'
        WHEN ac.name = 'MQ Broker' THEN 'Brokers'
        ELSE ac.name
      END AS name
    `
  }

  assetCategoryQuery(format = false) {
    const getLabel = (label: string) =>
      format && this.formatLabel[label] ? this.formatLabel[label] : label

    return Prisma.sql`
      CASE
        WHEN rt."name" IN (
          ${ResourceTypeEnum.CE_INSTANCE},
          ${ResourceTypeEnum.CE_RESERVED_INSTANCE},
          ${ResourceTypeEnum.CE_SPOT_INSTANCE},
          ${ResourceTypeEnum.CE_SECURITY_GROUP},
          ${ResourceTypeEnum.CE_ELASTIC_IP},
          ${ResourceTypeEnum.CE_IMAGE},
          ${ResourceTypeEnum.CE_VOLUME}
        ) THEN (
          CASE
            WHEN i.provider::TEXT = ${CloudProvider.AWS} THEN ${getLabel(
      CostAnalyticCategoryEnum.EC2,
    )}
            WHEN i.provider::TEXT = ${CloudProvider.GCP} THEN ${getLabel(
      CostAnalyticCategoryEnum.COMPUTE_ENGINE,
    )}
            WHEN i.provider::TEXT = ${CloudProvider.AZURE} THEN ${getLabel(
      CostAnalyticCategoryEnum.VIRTUAL_MACHINE,
    )}
            ELSE ${getLabel(CostAnalyticCategoryEnum.COMPUTE)}
          END
        )

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CE_SNAPSHOT}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.STORAGE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CE_FIREWALL},
          ${ResourceTypeEnum.CE_SUBNET}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.NETWORK)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.DB_RDS_INSTANCE},
          ${ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE},
          ${ResourceTypeEnum.DB_RDS_PARAM_GROUP},
          ${ResourceTypeEnum.DB_RDS_CLUSTER_PARAM_GROUP},
          ${ResourceTypeEnum.DB_RDS_OPTION_GROUP},
          ${ResourceTypeEnum.DB_RDS_CLUSTER_SNAPSHOT},
          ${ResourceTypeEnum.DB_RDS_SNAPSHOT},
          ${ResourceTypeEnum.DB_RDS_EVENT_SUBSCRIPTION},
          ${ResourceTypeEnum.DB_RDS_SECURITY_GROUP},
          ${ResourceTypeEnum.DB_RDS_SUBNET_GROUP}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.RDS)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CE_LOAD_BALANCER},
          ${ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION},
          ${ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK},
          ${ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.LOAD_BALANCER)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.STORAGE_GLACIER_VAULT}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.ARCHIVE_STORAGE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.STORAGE_FILE}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.FILE_STORAGE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.DB_DYNAMODB_TABLE}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.DYNAMO_DB)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.BIGQUERY_TABLE},
          ${ResourceTypeEnum.BIGQUERY_DATASET}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.BIG_QUERY)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.STORAGE_OBJECT}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.OBJECT_STORAGE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CE_NETWORK_INTERFACE}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.NETWORK_INTERFACE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CE_NETWORK}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.VPC)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CE_GLOBAL_ADDRESS}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.GLOBAL_ADDRESS)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.NETWORK_DNS_PUBLIC}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.PUBLIC_DNS)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.NETWORK_DNS_PRIVATE}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.PRIVATE_DNS)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.DB_SQL_DATABASE},
          ${ResourceTypeEnum.DB_MONGO},
          ${ResourceTypeEnum.DB_CASSANDRA},
          ${ResourceTypeEnum.DB_INFLUX},
          ${ResourceTypeEnum.DB_REDIS},
          ${ResourceTypeEnum.DB_DDS},
          ${ResourceTypeEnum.DB_GAUSSDB},
          ${ResourceTypeEnum.DB_MARIADB},
          ${ResourceTypeEnum.DB_COSMOSDB},
          ${ResourceTypeEnum.DB_SQL},
          ${ResourceTypeEnum.DB_MYSQL},
          ${ResourceTypeEnum.DB_POSTGRESQL},
          ${ResourceTypeEnum.DB_UGO_MIGRATION_PROJECT},
          ${ResourceTypeEnum.DB_UGO_EVALUATION_PROJECT},
          ${ResourceTypeEnum.DB_SQL_USER}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.SQL_DATABASE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.PUB_SUB}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.PUBSUB)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CONTAINER_K8S_CLUSTER},
          ${ResourceTypeEnum.AWS_ECS_CLUSTER}
        ) THEN (
          CASE
            WHEN i.provider::TEXT = ${CloudProvider.AWS} THEN ${getLabel(
      CostAnalyticCategoryEnum.ECS_EKS,
    )}
            WHEN i.provider::TEXT = ${CloudProvider.GCP} THEN ${getLabel(
      CostAnalyticCategoryEnum.GKE,
    )}
            WHEN i.provider::TEXT = ${CloudProvider.AZURE} THEN ${getLabel(
      CostAnalyticCategoryEnum.AKS,
    )}
            ELSE ${getLabel(CostAnalyticCategoryEnum.CLUSTER)}
          END
        )

        WHEN rt."name" IN (
          ${ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION},
          ${ResourceTypeEnum.CDN_AWS_CLOUDFRONT_STREAMING_DISTRIBUTION}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.CLOUD_FRONT)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_CHANNEL},
          ${ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT},
          ${
            ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP
          }
        ) THEN ${getLabel(CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_LIVE)}

        WHEN rt."name" IN (
          ${
            ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIATAILOR_PLAYBACK_CONFIGURATION
          }
        ) THEN ${getLabel(CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_TAILOR)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIACONNECT_FLOW}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_CONNECT)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIASTORE_CONTAINER}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_STORE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.MEDIAPACKAGE_CHANNEL},
          ${ResourceTypeEnum.MEDIAPACKAGE_ASSET},
          ${ResourceTypeEnum.MEDIAPACKAGE_ORIGIN_ENDPOINT},
          ${ResourceTypeEnum.MEDIAPACKAGE_PACKAGING_CONFIGURATION},
          ${
            ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIAPACKAGE_PACKAGING_GROUP
          }
        ) THEN ${getLabel(CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_PACKAGE)}

        WHEN rt."name" IN (
          ${ResourceTypeEnum.MQ_CONFIGURATION},
          ${ResourceTypeEnum.MQ_BROKER}
        ) THEN ${getLabel(CostAnalyticCategoryEnum.MQ)}

        ELSE ${CostAnalyticCategoryEnum.UNKNOWN}
      END AS category
    `
  }

  clearIntegrationsCache(orgId: number): Promise<any[]> {
    const keys = [CACHE_LIST_INTEGRATIONS]
    const promises = []

    for (const key of keys) {
      const cacheKeyPattern = RedisCacheUtils.buildKey(key, orgId, '*')
      promises.push(this.redisCacheService.mdel(cacheKeyPattern))
    }

    return Promise.all(promises)
  }
}
