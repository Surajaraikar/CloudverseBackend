import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import _ from 'lodash'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'

@Injectable()
export class IdleMemorystore extends GenerationBase {
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.IDLE_MEMORYSTORE)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.MEMORYSTORE_DELETE
  }

  async getPeriod(category: ThresholdCategory): Promise<number> {
    if (this.category == ThresholdCategoryEnum.IDLE_MEMORYSTORE) {
      const setting = await this.getSetting()
      const idleMemorystoreSetting = setting[ThresholdCategoryEnum.IDLE_MEMORYSTORE]
      if (idleMemorystoreSetting?.length) {
        const memorystoreAge = idleMemorystoreSetting.find(
          (item) =>
            item.thresholdResource.type == ThresholdResourceEnum.IDLE_MEMORYSTORE_IDLE_DAYS,
        )
        if (memorystoreAge) {
          return memorystoreAge.value
        }
      }
    }
    return category.period
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    const rules = setting.filter(
      (item) =>
        item.thresholdResource.status &&
        item.thresholdResource.type != ThresholdResourceEnum.IDLE_MEMORYSTORE_IDLE_DAYS,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_MEMORYSTORE
  }

  async getDescription(resourceData: ResourceData): Promise<string> {
    const period = await this.getPeriod(null)
    return `This Memorystore instance has been idle for ${period} days with minimal activity. Consider deleting this instance to save on costs.`
  }
}