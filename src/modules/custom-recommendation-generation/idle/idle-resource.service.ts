import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { IdleSnapshot } from './idle-snapshot/idle-snapshot.service'
import { IdleVM } from './idle-vm/idle-vm.service'
import { IdleNetwork } from './idle-network/idle-network.service'
import { IdleRDS } from './idle-rds/idle-rds.service'
import { IdleDynamoDb } from './idle-dynamo-db/idle-dynamo-db.service'
import { IdleEIP } from './idle-eip/idle-eip.service'
import { IdleVolume } from './idle-volume/idle-volume.service'
import { IdleS3 } from './idle-s3/idle-s3.service'
import { THRESHOLD_CATEGORY_IDS } from '@common/constants/data-threshold-seed.constant'
import { IdleNatGateway } from './idle-nat-gateway/idle-nat-gateway.service'
import { IdleLoadBalancer } from './idle-loadbalancer/idle-loadbalancer.service'
import { IdleK8s } from './idle-k8s/idle-k8s.service'
import { IdleRedshift } from './idle-redshift/idle-redshift.service'
import { IdleSynapseAnalytics } from './idle-synapse-analytics/idle-synapse-analytics.service'
import { IdleElasticache } from './idle-elasticache/idle-elasticache.service'
import { IdleAzureCache } from './idle-azure-cache/idle-azure-cache.service'
import { IdleCloudFunction } from './idle-cloud-function/idle-cloud-function.service'
import { IdleSnowflakeWarehouse } from './idle-snowflake/idle-snowflake.service'
import { IdleDatabricksClusterService } from './idle-databricks-cluster/idle-databricks-cluster.service'
@Injectable()
export class IdleResourceService implements RecommenderInterface {
  private logger = new Logger(IdleResourceService.name)

  constructor(
    private readonly prisma: PrismaService,
    private idleVM: IdleVM,
    private idleSnapshot: IdleSnapshot,
    private idleNetwork: IdleNetwork,
    private idleRDS: IdleRDS,
    private idleDynamoDb: IdleDynamoDb,
    private idleEIP: IdleEIP,
    private idleVolume: IdleVolume,
    private idleS3: IdleS3,
    private idleNatGateway: IdleNatGateway,
    private idleLoadBalancer: IdleLoadBalancer,
    private idleK8s: IdleK8s,
    private idleRedshift: IdleRedshift,
    private idleSynapseAnalytics: IdleSynapseAnalytics,
    private idleElasticache: IdleElasticache,
    private idleAzureCache: IdleAzureCache,
    private idleCloudFunction: IdleCloudFunction,
    private idleSnowflake: IdleSnowflakeWarehouse,
    private idleDatabricksClusterService: IdleDatabricksClusterService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options?: any,
  ): Promise<any[]> {
    const { orgId } = integration
    const { cloudIds, thresholdCategories } = options

    const thresholdCategoryIds =
      thresholdCategories && thresholdCategories.length > 0
        ? thresholdCategories.map((item) => THRESHOLD_CATEGORY_IDS[item])
        : [
            THRESHOLD_CATEGORY_IDS.COMPUTE,
            THRESHOLD_CATEGORY_IDS.STORAGE,
            THRESHOLD_CATEGORY_IDS.NETWORK,
            THRESHOLD_CATEGORY_IDS.SNAPSHOT,
            THRESHOLD_CATEGORY_IDS.RDS,
            THRESHOLD_CATEGORY_IDS.DYNAMO_DB,
            THRESHOLD_CATEGORY_IDS.ELASTIC_IP,
            THRESHOLD_CATEGORY_IDS.S3,
            THRESHOLD_CATEGORY_IDS.NAT_GATEWAY,
            THRESHOLD_CATEGORY_IDS.IDLE_LOAD_BALANCER,
            THRESHOLD_CATEGORY_IDS.IDLE_K8S,
            THRESHOLD_CATEGORY_IDS.IDLE_REDSHIFT,
            THRESHOLD_CATEGORY_IDS.IDLE_SYNAPSE_ANALYTICS,
            THRESHOLD_CATEGORY_IDS.IDLE_ELASTICACHE,
            THRESHOLD_CATEGORY_IDS.IDLE_AZURE_CACHE,
            THRESHOLD_CATEGORY_IDS.IDLE_CLOUD_FUNCTION,
            THRESHOLD_CATEGORY_IDS.IDLE_SNOWFLAKE_WAREHOUSE,
            THRESHOLD_CATEGORY_IDS.IDLE_DATABRICKS_CLUSTER,
          ]

    const mappingResourceType = await this.prisma.thresholdMapping.findMany({
      where: {
        thresholdCategory: {
          status: true,
          id: {
            in: thresholdCategoryIds,
          },
        },
      },
      include: {
        thresholdCategory: true,
      },
    })

    const objMappingType = {}
    mappingResourceType.forEach((item) => {
      objMappingType[item.resourceTypeId] = item
    })

    const resourceTypeIds = Object.keys(objMappingType)

    const jobInfoWhereClause: any = {
      isDeleted: false,
      integration: {
        isDeleted: false,
        id: integration.id,
      },
    }

    if (resourceTypeIds && resourceTypeIds.length > 0) {
      jobInfoWhereClause.resourceTypeId = { in: resourceTypeIds.map(Number) }
    }

    const whereClause: any = {
      jobInfo: jobInfoWhereClause,
      isDeleted: false,
    }

    if (cloudIds && cloudIds.length > 0) {
      whereClause.cloudId = { in: cloudIds }
    }

    const containerNodeCloudIds = await this.prisma.containerNode.findMany({
        select: { cloudId: true },
        where: {
          isDeleted: false,
          container: {
            isDeleted: false,
            resourceData: {
              jobInfo: {
                isDeleted: false,
                integration: {
                  isDeleted: false,
                  id: integration.id,
                },
              },
            },
          },
        },
      })
    
    const cloudIdSet = new Set(containerNodeCloudIds.map(cn => cn.cloudId))

    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: whereClause,
        include: {
          jobInfo: {
            include: {
              integration: true,
            },
          },
        },
      })
    
     for (const rd of resourceData) {
      if (cloudIdSet.has(rd.cloudId) && rd.jobInfo?.resourceTypeId === 1 && rd.jobInfo.integration.provider !== 'AZURE') {
         rd.jobInfo.resourceTypeId = 226
      }
    }

    const objMappingResourceData = {}

    resourceData.forEach((item) => {
      const resourceTypeId = item.jobInfo.resourceTypeId
      if (objMappingType[resourceTypeId]) {
        if (!objMappingResourceData[resourceTypeId]) {
          objMappingResourceData[resourceTypeId] = []
        }
        objMappingResourceData[resourceTypeId].push(item)
      }
    })

    for (let i = 0; i < resourceTypeIds.length; i++) {
      const resourceTypeId = resourceTypeIds[i]
      if (objMappingResourceData[resourceTypeId]) {
        const resourceType = objMappingType[resourceTypeId]
        switch (resourceType.thresholdCategory.type) {
          case ThresholdCategoryEnum.COMPUTE:
            try {
              this.idleVM.setOrgId(orgId)
              await this.idleVM.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.SNAPSHOT:
            try {
              this.idleSnapshot.setOrgId(orgId)
              await this.idleSnapshot.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.NETWORK:
            try {
              this.idleNetwork.setOrgId(orgId)
              await this.idleNetwork.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.RDS:
            try {
              this.idleRDS.setOrgId(orgId)
              await this.idleRDS.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.DYNAMO_DB:
            try {
              this.idleDynamoDb.setOrgId(orgId)
              await this.idleDynamoDb.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.ELASTIC_IP:
            try {
              this.idleEIP.setOrgId(orgId)
              await this.idleEIP.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.STORAGE:
            try {
              this.idleVolume.setOrgId(orgId)
              await this.idleVolume.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.S3:
            try {
              this.idleS3.setOrgId(orgId)
              await this.idleS3.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.NAT_GATEWAY:
            try {
              this.idleNatGateway.setOrgId(orgId)
              await this.idleNatGateway.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.IDLE_LOAD_BALANCER:
            try {
              this.idleLoadBalancer.setOrgId(orgId)
              await this.idleLoadBalancer.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          case ThresholdCategoryEnum.IDLE_K8S:
            try {
              this.idleK8s.setOrgId(orgId)
              await this.idleK8s.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break
            
            case ThresholdCategoryEnum.IDLE_REDSHIFT:
            try {
              this.idleRedshift.setOrgId(orgId)
              await this.idleRedshift.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break
            
            case ThresholdCategoryEnum.IDLE_SYNAPSE_ANALYTICS:
            try {
              this.idleSynapseAnalytics.setOrgId(orgId)
              await this.idleSynapseAnalytics.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break
            
            case ThresholdCategoryEnum.IDLE_ELASTICACHE:
            try {
              this.idleElasticache.setOrgId(orgId)
              await this.idleElasticache.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break
            
            case ThresholdCategoryEnum.IDLE_AZURE_CACHE:
            try {
              this.idleAzureCache.setOrgId(orgId)
              await this.idleAzureCache.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break
            
            case ThresholdCategoryEnum.IDLE_CLOUD_FUNCTION:
            try {
              this.idleCloudFunction.setOrgId(orgId)
              await this.idleCloudFunction.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break
            
            case ThresholdCategoryEnum.IDLE_SNOWFLAKE_WAREHOUSE:
            try {
              this.idleSnowflake.setOrgId(orgId)
              await this.idleSnowflake.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break
            
            case ThresholdCategoryEnum.IDLE_DATABRICKS_CLUSTER:
            try {
              this.idleDatabricksClusterService.setOrgId(orgId)
              await this.idleDatabricksClusterService.generateMany(
                orgId,
                jobInfoId,
                objMappingResourceData[resourceTypeId],
              )
            } catch (error) {
              this.logger.warn(error)
            }
            break

          default:
            this.logger.warn(
              `Service ${resourceType.thresholdCategory.type} not found!`,
            )
            break
        }
      }
    }

    return []
  }
}
