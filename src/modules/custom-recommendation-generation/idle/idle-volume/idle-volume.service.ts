import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import {
  CloudProvider,
  RecommendationState,
  RecommendationType,
  ResourceData,
} from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

@Injectable()
export class IdleVolume extends GenerationBase {
  constructor() {
    super(ThresholdType.Idle, ThresholdCategoryEnum.STORAGE)
  }

  async checkReplicate(resourceData: ResourceData) {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: {
        resourceDataId: resourceData.id,
        isDeleted: false,
        type: RecommendationType.ASSET,
        state: {
          notIn: [
            RecommendationState.DISMISSED,
            RecommendationState.IMPLEMENTED,
            RecommendationState.ERROR_PRONE,
          ],
        },
        AND: {
          OR: [
            {
              jobInfo: {
                resourceType: {
                  name: ResourceTypeEnum.IDLE_PD_RECOMMENDER,
                },
              },
            },
            {
              subType: CustomRecommendationSubTypeEnum.IDLE_VOLUME,
            },
          ],
        },
      },
    })

    if (recommendation) {
      return false
    }

    return true
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    const jobInfo = await this.prisma.jobInfo.findFirst({
      where: {
        id: resourceData.jobInfoId,
      },
      include: {
        resourceType: true,
      },
    })

    if (jobInfo.resourceType.name === ResourceTypeEnum.CE_VOLUME) {
      const isAttached = await this.isAttached(resourceData)
      if (isAttached) {
        return RECOMMENDATION_ACTION_ENUM.VOLUME_DELETE
      }
    }

    return RECOMMENDATION_ACTION_ENUM.DELETE
  }

  async isAttached(resourceData: ResourceData): Promise<boolean> {
    const cloudProvider = await this.getCloudProvider(resourceData)
    switch (cloudProvider) {
      case CloudProvider.AWS: {
        const { variant }: { variant: any } = resourceData
        if (variant?.Attachments?.length) {
          return true
        }
        return false
      }
      case CloudProvider.AZURE: {
        const { variant }: { variant: any } = resourceData
        if (variant?.diskState === 'Unattached') {
          return false
        }
        return true
      }
      default:
        break
    }
    return false
  }

  async validateBasedRule(resourceData: ResourceData): Promise<boolean> {
    const jobInfo = await this.prisma.jobInfo.findFirst({
      where: {
        id: resourceData.jobInfoId,
      },
      include: {
        resourceType: true,
      },
    })

    if (jobInfo.resourceType.name === ResourceTypeEnum.CE_VOLUME) {
      const isAttached = await this.isAttached(resourceData)
      if (!isAttached) {
        return true
      }
    }

    return super.validateBasedRule(resourceData)
  }

  async getDescription(resourceData: ResourceData): Promise<string> {
    const jobInfo = await this.prisma.jobInfo.findFirst({
      where: {
        id: resourceData.jobInfoId,
      },
      include: {
        resourceType: true,
      },
    })

    if (jobInfo.resourceType.name === ResourceTypeEnum.CE_VOLUME) {
      const isAttached = await this.isAttached(resourceData)
      if (!isAttached) {
        return 'Unassociated volume'
      }
    }

    return super.getDescription(resourceData)
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_VOLUME
  }
}
