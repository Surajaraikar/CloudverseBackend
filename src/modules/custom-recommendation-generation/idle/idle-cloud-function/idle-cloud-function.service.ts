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
export class IdleCloudFunction extends GenerationBase {
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.IDLE_CLOUD_FUNCTION)
  }
  

  private async getMonthlyStorageCost(resourceData: ResourceData): Promise<number> {
    return 0.30 // Default monthly storage cost for idle function
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.CLOUD_FUNCTION_DELETE
  }

  async getPeriod(category: ThresholdCategory): Promise<number> {
    if (this.category == ThresholdCategoryEnum.IDLE_CLOUD_FUNCTION) {
      const setting = await this.getSetting()
      const idleFunctionSetting = setting[ThresholdCategoryEnum.IDLE_CLOUD_FUNCTION]
      if (idleFunctionSetting?.length) {
        const idleDays = idleFunctionSetting.find(
          (item) =>
            item.thresholdResource.type == ThresholdResourceEnum.IDLE_CLOUD_FUNCTION_IDLE_DAYS,
        )
        if (idleDays) {
          return idleDays.value
        }
      }
    }
    return category?.period || 30
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    const rules = setting.filter(
      (item) =>
        item.thresholdResource.status &&
        item.thresholdResource.type != ThresholdResourceEnum.IDLE_CLOUD_FUNCTION_IDLE_DAYS,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }
  
  async getDescription(resourceData: ResourceData): Promise<string> {
    const period = await this.getPeriod(null)
    return `This Cloud Function has been idle for at least ${period} days. Consider deleting or archiving it to eliminate unnecessary costs.`
  } 

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_CLOUD_FUNCTION
  }
}