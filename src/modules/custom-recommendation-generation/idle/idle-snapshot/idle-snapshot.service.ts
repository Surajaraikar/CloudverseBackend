import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'

@Injectable()
export class IdleSnapshot extends GenerationBase {
  constructor() {
    super(ThresholdType.Idle, ThresholdCategoryEnum.SNAPSHOT)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.DELETE
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.SNAPSHOT) {
      const setting = await this.getSetting()
      const snapshopSetting = setting[ThresholdCategoryEnum.SNAPSHOT]
      if (snapshopSetting.length) {
        return snapshopSetting[0].value
      }
    }
    return category.period
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_SNAPSHOT
  }
}
