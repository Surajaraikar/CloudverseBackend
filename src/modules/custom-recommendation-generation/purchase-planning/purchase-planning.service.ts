import _ from 'lodash'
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
import { PurchasePlanningReservedInstance } from './reserved-instance/reserved-instance.service'
import { ThresholdSettingTenantTagService } from '@modules/threshold-setting-tenant-tag/threshold-setting-tenant-tag.service'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { THRESHOLD_CATEGORY_IDS } from '@common/constants/data-threshold-seed.constant'
import { PurchasePlanningNatGateway } from './nat-gateway/nat-gateway.service'
import { PurchasePlanningRDS } from './rds/rds.service'
import { PurchasePlanningK8S } from './k8s/k8s.service'

@Injectable()
export class PurchasePlanningService implements RecommenderInterface {
  private logger = new Logger(PurchasePlanningService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly purchasePlanningReservedInstance: PurchasePlanningReservedInstance,
    private readonly thresholdSettingTag: ThresholdSettingTenantTagService,
    private readonly purchasePlanningNatGateway: PurchasePlanningNatGateway,
    private readonly purchasePlanningRDS: PurchasePlanningRDS,
    private readonly purchasePlanningK8S: PurchasePlanningK8S,    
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
            THRESHOLD_CATEGORY_IDS.PURCHASE_PLANNING_RI,
            THRESHOLD_CATEGORY_IDS.PURCHASE_PLANNING_NAT_GATEWAY,
            THRESHOLD_CATEGORY_IDS.PURCHASE_PLANNING_RDS,
            THRESHOLD_CATEGORY_IDS.PURCHASE_PLANNING_K8S,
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
        const resources = objMappingResourceData[resourceTypeId]
        const resourceWithTags = await this.resourceWithTags(
          integration,
          resources,
        )

        if (resourceWithTags.length) {
          switch (resourceType.thresholdCategory.type) {
            case ThresholdCategoryEnum.PURCHASE_PLANNING_RI:
              if ([CloudProvider.AWS, CloudProvider.AZURE].includes(integration.provider)) {
                try {
                  const resourceRunning = resourceWithTags.filter((item) => {
                    return item.resourceState === ResourceDataState.RUNNING
                  })

                  if (resourceRunning.length) {
                    this.purchasePlanningReservedInstance.setOrgId(orgId)
                    await this.purchasePlanningReservedInstance.generateMany(
                      orgId,
                      jobInfoId,
                      resourceWithTags,
                    )
                  }
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break

            case ThresholdCategoryEnum.PURCHASE_PLANNING_K8S:
              if ([CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP].includes(integration.provider)) {
                try {
                  const resourceRunning = resourceWithTags.filter((item) => {
                    return item.resourceState === ResourceDataState.RUNNING
                  })

                  if (resourceRunning.length) {
                    this.purchasePlanningK8S.setOrgId(orgId)
                    await this.purchasePlanningK8S.generateMany(
                      orgId,
                      jobInfoId,
                      resourceWithTags,
                    )
                  }
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break 

            case ThresholdCategoryEnum.PURCHASE_PLANNING_NAT_GATEWAY:
              if ([CloudProvider.AWS, CloudProvider.AZURE].includes(integration.provider)) {
                try {
                  const resourceRunning = resourceWithTags.filter((item) => {
                    return item.resourceState === ResourceDataState.RUNNING
                  })

                  if (resourceRunning.length) {
                    this.purchasePlanningNatGateway.setOrgId(orgId)
                    await this.purchasePlanningNatGateway.generateMany(
                      orgId,
                      jobInfoId,
                      resourceWithTags,
                    )
                  }
                } catch (error) {
                  this.logger.warn(error)
                }
              }
              break
            
            case ThresholdCategoryEnum.PURCHASE_PLANNING_RDS:
               if ([CloudProvider.AWS, CloudProvider.AZURE].includes(integration.provider)) {
                try {
                  const resourceRunning = resourceWithTags.filter((item) => {
                    return item.resourceState === ResourceDataState.RUNNING
                  })

                  if (resourceRunning.length) {
                    this.purchasePlanningRDS.setOrgId(orgId)
                    await this.purchasePlanningRDS.generateMany(
                      orgId,
                      jobInfoId,
                      resourceWithTags,
                    )
                  }
                } catch (error) {
                  this.logger.warn(error)
                }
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
    }

    return []
  }

  async resourceWithTags(
    integration: Integration,
    resources: ResourceData[],
  ): Promise<ResourceData[]> {
    const tags = await this.thresholdSettingTag.findByOrgId(
      integration.orgId,
      ThresholdType.PurchasePlanning,
    )
    if (tags.length) {
      const resourceIds = resources.map((item) => item.id)
      const resourceTags = await this.prisma.tagMapping.findMany({
        where: {
          resourceDataId: {
            in: resourceIds,
          },
          tag: {
            isDeleted: false,
          },
        },
        include: {
          tag: true,
        },
      })
      if (resourceTags.length) {
        let resourcesWithTags = []
        resourceTags.forEach((item) => {
          const tag = item.tag
          if (tags.includes(tag.value)) {
            resourcesWithTags.push(item.resourceDataId)
          }

          if (tags.includes(tag.key)) {
            resourcesWithTags.push(item.resourceDataId)
          }
        })

        resourcesWithTags = _.uniq(resourcesWithTags)
        if (resourcesWithTags.length) {
          return resources.filter((item) => resourcesWithTags.includes(item.id))
        }
      }
    }
    return resources
  }
}
