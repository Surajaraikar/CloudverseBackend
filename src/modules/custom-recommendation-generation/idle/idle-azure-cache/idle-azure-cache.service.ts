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
export class IdleAzureCache extends GenerationBase {
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.IDLE_AZURE_CACHE)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.AZURE_CACHE_DELETE
  }

  async getPeriod(category: ThresholdCategory): Promise<number> {
    if (this.category == ThresholdCategoryEnum.IDLE_AZURE_CACHE) {
      const setting = await this.getSetting()
      const idleAzureCacheSetting = setting[ThresholdCategoryEnum.IDLE_AZURE_CACHE]
      if (idleAzureCacheSetting?.length) {
        const cacheAge = idleAzureCacheSetting.find(
          (item) =>
            item.thresholdResource.type == ThresholdResourceEnum.IDLE_AZURE_CACHE_IDLE_DAYS,
        )
        if (cacheAge) {
          return cacheAge.value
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
        item.thresholdResource.type != ThresholdResourceEnum.IDLE_AZURE_CACHE_IDLE_DAYS,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }
  
  async getDescription(resourceData: ResourceData): Promise<string> {
    const period = await this.getPeriod(null)
    return `This Azure Cache for Redis instance has been idle for ${period} days with minimal activity. Consider deleting this cache to save on costs.`
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_AZURE_CACHE
  }
}