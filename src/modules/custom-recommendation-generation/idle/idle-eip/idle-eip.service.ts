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
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

@Injectable()
export class IdleEIP extends GenerationBase {
  constructor() {
    super(ThresholdType.Idle, ThresholdCategoryEnum.ELASTIC_IP)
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
                  name: ResourceTypeEnum.IDLE_IP_ADDRESS_RECOMMENDER,
                },
              },
            },
            {
              subType: CustomRecommendationSubTypeEnum.IDLE_IP_ADDRESS,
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
    return RECOMMENDATION_ACTION_ENUM.DELETE
  }

  async validateBasedRule(resourceData: ResourceData): Promise<boolean> {
    const cloudProvider = await this.getCloudProvider(resourceData)
    if (cloudProvider == CloudProvider.AZURE) {
      const { variant }: { variant: any } = resourceData
      const { ipConfiguration } = variant
      if (!ipConfiguration) {
        return true
      }
    }
    if ( cloudProvider == CloudProvider.AWS) {
      const { variant }: { variant: any } = resourceData
      const { AssociationId } = variant
      if (!AssociationId) {
        return true
      }
    }
    if ( cloudProvider == CloudProvider.GCP) {
      const { variant }: { variant: any } = resourceData
      const { status } = variant
      if (status !== 'IN_USE') {
        return true
      }
    }
    return false
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_IP_ADDRESS
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const { variant }: { variant: any } = resourceData
    const { ipAddress } = variant
    const title = BASED_RULE_TITLE[this.category].RUNNING
    const txt = StringUtils.replaceString(title, {
      '{{cost}}':
        potentialSaving === 0 ? 'cost' : `$${potentialSaving} / Month`,
      '{{cloudId}}': ipAddress || resourceData.cloudId,
      '{{action}}': await this.getActionTitle(resourceData),
    })

    return txt
  }
}
