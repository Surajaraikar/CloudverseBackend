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
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'

@Injectable()
export class IdleSynapseAnalytics extends GenerationBase {
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.IDLE_SYNAPSE_ANALYTICS)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.SYNAPSE_PAUSE_RESUME
  }

  async getPeriod(category: ThresholdCategory): Promise<number> {
    if (this.category == ThresholdCategoryEnum.IDLE_SYNAPSE_ANALYTICS) {
      const setting = await this.getSetting()
      const idleSynapseSetting = setting[ThresholdCategoryEnum.IDLE_SYNAPSE_ANALYTICS]
      if (idleSynapseSetting?.length) {
        const synapseAge = idleSynapseSetting.find(
          (item) =>
            item.thresholdResource.type == ThresholdResourceEnum.IDLE_SYNAPSE_IDLE_DAYS,
        )
        if (synapseAge) {
          return synapseAge.value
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
        item.thresholdResource.type != ThresholdResourceEnum.IDLE_SYNAPSE_IDLE_DAYS,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_SYNAPSE_ANALYTICS
  }
}