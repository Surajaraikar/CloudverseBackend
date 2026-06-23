import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'

@Injectable()
export class UnderutilizedVolumeService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedIaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_VOLUME,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const currentCost = await this.getCurrentCost(orgId, resourceData)
    if (currentCost) {
      return Number(currentCost) / 2
    }
    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    return super.getCurrentCost(orgId, resourceData)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_VOLUME
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_VOLUME
  }
}
