import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Inject, Injectable } from '@nestjs/common'
import {
  CloudProvider,
  RecommendationState,
  RecommendationType,
  ResourceData,
  ResourceStateObservation,
} from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { StateObservationService } from '@modules/cloud-resources/state-observations/state-observations.service'
import moment from 'moment'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

@Injectable()
export class IdleVM extends GenerationBase {
  @Inject()
  private stateObservation: StateObservationService

  constructor() {
    super(ThresholdType.Idle, ThresholdCategoryEnum.COMPUTE)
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
                  name: ResourceTypeEnum.IDLE_VM_RECOMMENDER,
                },
              },
            },
            {
              subType: CustomRecommendationSubTypeEnum.IDLE_VM,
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
    const state = resourceData.resourceState
    switch (state) {
      case ResourceDataState.RUNNING:
        return RECOMMENDATION_ACTION_ENUM.STOP
      case ResourceDataState.STOPPED:
        return RECOMMENDATION_ACTION_ENUM.DELETE
      default:
        return ''
    }
  }

  async validateBasedRule(resourceData: ResourceData): Promise<boolean> {
    const cloudProvider = await this.getCloudProvider(resourceData)
    // if (cloudProvider == CloudProvider.GCP) {
    //   return false
    // }

    const resourceId = resourceData.id
    const lastState: ResourceStateObservation =
      await this.stateObservation.findLastState(resourceId)
    if (lastState) {
      if (lastState.toState == ResourceDataState.STOPPED) {
        const today = moment()
        const lastStateDate = moment(lastState.datetime)
        const diffDays = today.diff(lastStateDate, 'days')
        const category = await this.prisma.thresholdCategory.findFirst({
          where: {
            type: this.category,
          },
        })
        return diffDays >= category.period
      }
    }
    return super.validateBasedRule(resourceData)
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_VM
  }
}
