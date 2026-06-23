import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SpotVMService } from './vm/vm.service'

@Injectable()
export class SpotRecommendationService {
  private logger = new Logger(SpotRecommendationService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly spotVMService: SpotVMService,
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
        ? thresholdCategories.map((item) => ThresholdCategoryEnum[item])
        : [ThresholdCategoryEnum.SPOT_VM]

    const mappingResourceType = await this.prisma.thresholdMapping.findMany({
      where: {
        thresholdCategory: {
          status: true,
          type: {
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

    const resourceData = await this.prisma.resourceData.findMany({
      where: whereClause,
      include: {
        jobInfo: {
          include: {
            integration: true,
          },
        },
      },
    })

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
          case ThresholdCategoryEnum.SPOT_VM:
            try {
              this.spotVMService.setOrgId(orgId)
              await this.spotVMService.generateMany(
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
              `Service for threshold category ${resourceType.thresholdCategory.type} not found!`,
            )
            break
        }
      }
    }

    return []
  }
}