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
export class IdleRedshift extends GenerationBase {
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.IDLE_REDSHIFT)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.REDSHIFT_PAUSE_RESUME
  }

  async getPeriod(category: ThresholdCategory): Promise<number> {
    if (this.category == ThresholdCategoryEnum.IDLE_REDSHIFT) {
      const setting = await this.getSetting()
      const idleRedshiftSetting = setting[ThresholdCategoryEnum.IDLE_REDSHIFT]
      if (idleRedshiftSetting?.length) {
        const redshiftAge = idleRedshiftSetting.find(
          (item) =>
            item.thresholdResource.type == ThresholdResourceEnum.IDLE_REDSHIFT_IDLE_DAYS,
        )
        if (redshiftAge) {
          return redshiftAge.value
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
        item.thresholdResource.type != ThresholdResourceEnum.IDLE_REDSHIFT_IDLE_DAYS,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_REDSHIFT
  }  
}
