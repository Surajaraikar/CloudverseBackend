import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import {
  CloudProvider,
  Integration,
  ResourceData,
  ResourceDataState,
} from '@prisma/client'
import { UnderutilizedDynamoDbService } from './dynamo-db/dynamo-db.service'
import { UnderutilizedVolumeService } from './volume/volume.service'
import { THRESHOLD_CATEGORY_IDS } from '@common/constants/data-threshold-seed.constant'
import { UnderutilizedVMService } from './vm/vm.service'
import { UnderutilizedRDSService } from './rds/rds.service'
import { UnderutilizedECSService } from './ecs/ecs.service'
import { UnderutilizedNatGatewayService } from './nat-gateway/nat-gateway.service'
import { UnderutilizedRedshiftService } from './redshift/redshift.service'
import { UnderutilizedK8sNodeService } from './k8s/k8s-node.service'
import { UnderutilizedElasticacheService } from './elasticache/elasticache.service'
import { UnderutilizedOpensearchService } from './opensearch/opensearch.service'
import { UnderutilizedS3Service } from './s3/s3.service'
import { UnderutilizedAzureCacheService } from './azure-cache/azure-cache.service'
import { UnderutilizedCloudFunctionService } from './cloud-function/cloud-function.service'
import { UnderutilizedSnowflakeWarehouseService } from './snowflake/snowflake.service'
import { UnderutilizedDatabricksClusterService } from './databricks-cluster/databricks-cluster.service'

@Injectable()
export class UnderutilizedService implements RecommenderInterface {
  private logger = new Logger(UnderutilizedService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly underutilizedRDS: UnderutilizedRDSService,
    private readonly underutilizedDynamoDb: UnderutilizedDynamoDbService,
    private readonly underutilizedVolume: UnderutilizedVolumeService,
    private readonly underutilizedVM: UnderutilizedVMService,
    private readonly underutilizedECS: UnderutilizedECSService,
    private readonly underutilizedNatGateway: UnderutilizedNatGatewayService,
    private readonly underutilizedRedshift: UnderutilizedRedshiftService,
    private readonly underutilizedK8sNode: UnderutilizedK8sNodeService,
    private readonly underutilizedElasticache: UnderutilizedElasticacheService,
    private readonly underutilizedOpensearch: UnderutilizedOpensearchService,
    private readonly underutilizedS3: UnderutilizedS3Service,
    private readonly underutilizedAzureCache: UnderutilizedAzureCacheService,
    private readonly underutilizedCloudFunction: UnderutilizedCloudFunctionService,
    private readonly underutilizedSnowflake: UnderutilizedSnowflakeWarehouseService,
    private readonly underutilizedDatabricksCluster: UnderutilizedDatabricksClusterService,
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
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_DYNAMO_DB,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_VOLUME,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_VM,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_RDS,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_ECS,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_NAT_GATEWAY,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_REDSHIFT,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_K8S_NODE,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_ELASTICACHE,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_OPENSEARCH,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_S3,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_AZURE_CACHE,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_CLOUD_FUNCTION,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_SNOWFLAKE_WAREHOUSE,
            THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_DATABRICKS_CLUSTER,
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
                  case ThresholdCategoryEnum.UNDERUTILIZED_RDS:
                      try {
                          this.underutilizedRDS.setOrgId(orgId)
                          await this.underutilizedRDS.generateMany(
                            orgId,
                            jobInfoId,
                            objMappingResourceData[resourceTypeId],
                          )
                      } catch (error) {
                        this.logger.warn(error)
                      }
                    break
            
            case ThresholdCategoryEnum.UNDERUTILIZED_DYNAMO_DB:
              if (integration.provider === CloudProvider.AWS) {
                try {
                    const dynamoDbProvisioning =
                      this.dynamoDbProvisioning(objMappingResourceData[resourceTypeId])
                    if (dynamoDbProvisioning.length) {
                      this.underutilizedDynamoDb.setOrgId(orgId)
                      await this.underutilizedDynamoDb.generateMany(
                        orgId,
                        jobInfoId,
                        dynamoDbProvisioning,
                      )
                    }
                  }
                 catch (error) {
                  this.logger.warn(error)
                }
              }
              break

            case ThresholdCategoryEnum.UNDERUTILIZED_VOLUME:
              if (
                integration.provider === CloudProvider.AWS ||
                integration.provider === CloudProvider.AZURE
              ) {
                try {
                    this.underutilizedVolume.setOrgId(orgId)
                    await this.underutilizedVolume.generateMany(
                      orgId,
                      jobInfoId,
                      objMappingResourceData[resourceTypeId],
                    )
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break

            case ThresholdCategoryEnum.UNDERUTILIZED_VM: {
              try {
                const activeResources = this.listVMStateActive(objMappingResourceData[resourceTypeId])
                if (activeResources.length) {
                  this.underutilizedVM.setOrgId(orgId)
                  await this.underutilizedVM.generateMany(
                    orgId,
                    jobInfoId,
                    activeResources,
                  )
                }
              } catch (error) {
                this.logger.warn(error)
              }
              break
            }

            case ThresholdCategoryEnum.UNDERUTILIZED_ECS: {
              if (integration.provider === CloudProvider.AWS) {
                try {
                    this.underutilizedECS.setOrgId(orgId)
                    await this.underutilizedECS.generateMany(
                      orgId,
                      jobInfoId,
                      objMappingResourceData[resourceTypeId],
                    )
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break
            }

            case ThresholdCategoryEnum.UNDERUTILIZED_NAT_GATEWAY: {
              if (integration.provider === CloudProvider.AWS) {
                try {
                    this.underutilizedNatGateway.setOrgId(orgId)
                    await this.underutilizedNatGateway.generateMany(
                      orgId,
                      jobInfoId,
                      objMappingResourceData[resourceTypeId],
                    )
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_REDSHIFT: {
              if (integration.provider === CloudProvider.AWS) {
                try {
                    this.underutilizedRedshift.setOrgId(orgId)
                    await this.underutilizedRedshift.generateMany(
                      orgId,
                      jobInfoId,
                      objMappingResourceData[resourceTypeId],
                    )
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_K8S_NODE: {
              try {
                  this.underutilizedK8sNode.setOrgId(orgId)
                  await this.underutilizedK8sNode.generateMany(
                    orgId,
                    jobInfoId,
                    objMappingResourceData[resourceTypeId],
                  )
                }
               catch (error) {
                this.logger.warn(error)
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_ELASTICACHE: {
              if (integration.provider === CloudProvider.AWS) {
                try {
                    this.underutilizedElasticache.setOrgId(orgId)
                    await this.underutilizedElasticache.generateMany(
                      orgId,
                      jobInfoId,
                      objMappingResourceData[resourceTypeId],
                    )
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_OPENSEARCH: {
              if (integration.provider === CloudProvider.AWS) {
                try {
                    this.underutilizedOpensearch.setOrgId(orgId)
                    await this.underutilizedOpensearch.generateMany(
                      orgId,
                      jobInfoId,
                      objMappingResourceData[resourceTypeId],
                    )
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_S3: {
              try {
                this.underutilizedS3.setOrgId(orgId)
                await this.underutilizedS3.generateMany(
                  orgId,
                  jobInfoId,
                  objMappingResourceData[resourceTypeId],
                )
              } catch (error) {
                this.logger.warn(error)
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_AZURE_CACHE: {
              if (integration.provider === CloudProvider.AZURE) {
                try {
                    this.underutilizedAzureCache.setOrgId(orgId)
                    await this.underutilizedAzureCache.generateMany(
                      orgId,
                      jobInfoId,
                      objMappingResourceData[resourceTypeId],
                    )
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_CLOUD_FUNCTION: {
              try {
                this.underutilizedCloudFunction.setOrgId(orgId)
                await this.underutilizedCloudFunction.generateMany(
                  orgId,
                  jobInfoId,
                  objMappingResourceData[resourceTypeId],
                )
              } catch (error) {
                this.logger.warn(error)
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_SNOWFLAKE_WAREHOUSE: {
              try {
                  this.underutilizedSnowflake.setOrgId(orgId)
                  await this.underutilizedSnowflake.generateMany(
                    orgId,
                    jobInfoId,
                    objMappingResourceData[resourceTypeId],
                  )
              } catch (error) {
                this.logger.warn(error)
              }
              break
            }
            case ThresholdCategoryEnum.UNDERUTILIZED_DATABRICKS_CLUSTER: {
              try {
                  this.underutilizedDatabricksCluster.setOrgId(orgId)
                  await this.underutilizedDatabricksCluster.generateMany(
                    orgId,
                    jobInfoId,
                    objMappingResourceData[resourceTypeId],
                  )
              } catch (error) {
                this.logger.warn(error)
              }
              break
            }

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
  

  private dynamoDbProvisioning = (resources: ResourceData[]): ResourceData[] => {
    return resources.filter((resource) => {
      const { variant }: { variant: any } = resource
      if (variant?.BillingModeSummary?.BillingMode === 'PAY_PER_REQUEST') {
        return false
      } else {
        const readUnit = variant?.ProvisionedThroughput?.ReadCapacityUnits || 0
        const writeUnit =
          variant?.ProvisionedThroughput?.WriteCapacityUnits || 0
        if (readUnit && writeUnit) {
          return true
        }
      }

      return false
    })
  }

  private listVMStateActive = (resources: ResourceData[]): ResourceData[] => {
    const resource = []
    resources.forEach((item) => {
      if (
        item.resourceState === ResourceDataState.RUNNING ||
        item.resourceState === ResourceDataState.ACTIVE
      ) {
        resource.push(item)
      }
    })
    return resource
  }
}
