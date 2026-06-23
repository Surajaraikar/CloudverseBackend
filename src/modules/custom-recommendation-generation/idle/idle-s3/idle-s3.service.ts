import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import _ from 'lodash'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import {
  BASED_RULE_DESCRIPTION,
  BASED_RULE_TITLE,
} from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'

@Injectable()
export class IdleS3 extends GenerationBase {
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.S3)
  }

  async getAction(resourceData: ResourceData | any): Promise<string> {
    const provider = resourceData?.jobInfo?.integration?.provider
    switch (provider) {
      case CloudProvider.AWS:
        return RECOMMENDATION_ACTION_ENUM.S3_DELETE
      case CloudProvider.AZURE:
        return RECOMMENDATION_ACTION_ENUM.BOLB_STORAGE_DELETE
      case CloudProvider.GCP:
        return RECOMMENDATION_ACTION_ENUM.GCS_DELETE
      default:
        break
    }

    return RECOMMENDATION_ACTION_ENUM.S3_DELETE
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.S3) {
      const setting = await this.getSetting()
      const idleSetting = setting[ThresholdCategoryEnum.S3]
      if (idleSetting.length) {
        const age = idleSetting.find(
          (item) => item.thresholdResource.type == ThresholdResourceEnum.S3_AGE,
        )
        if (age) {
          return age.value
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
        item.thresholdResource.type != ThresholdResourceEnum.S3_AGE,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(resourceData?: ResourceData | any): string {
    if (resourceData) {
      const provider = resourceData?.jobInfo?.integration?.provider
      switch (provider) {
        case CloudProvider.AWS:
          return CustomRecommendationSubTypeEnum.IDLE_S3
        case CloudProvider.AZURE:
          return CustomRecommendationSubTypeEnum.IDLE_BLOB_STORAGE
        case CloudProvider.GCP:
          return CustomRecommendationSubTypeEnum.IDLE_GCS
        default:
          break
      }
    }
    return CustomRecommendationSubTypeEnum.IDLE_S3
  }

  getTextDescription(resourceData?: ResourceData | any): string {
    const provider = resourceData?.jobInfo?.integration?.provider
    switch (provider) {
      case CloudProvider.AWS:
        return BASED_RULE_DESCRIPTION[ThresholdResourceEnum.S3_TOTAL_REQUEST]
      case CloudProvider.AZURE:
        return BASED_RULE_DESCRIPTION[
          `${ThresholdResourceEnum.S3_TOTAL_REQUEST}_AZURE`
        ]
      default:
        return BASED_RULE_DESCRIPTION[ThresholdResourceEnum.S3_TOTAL_REQUEST]
    }
  }

  async getTitle(
    resourceData: ResourceData | any,
    potentialSaving: number,
  ): Promise<string> {
    let title
    const provider = resourceData?.jobInfo?.integration?.provider
    switch (provider) {
      case CloudProvider.AWS:
        title = BASED_RULE_TITLE[ThresholdCategoryEnum.S3].RUNNING
        break
      case CloudProvider.AZURE:
        title = BASED_RULE_TITLE[`${ThresholdCategoryEnum.S3}_AZURE`].RUNNING
        break
      case CloudProvider.GCP:
        title = BASED_RULE_TITLE[`${ThresholdCategoryEnum.S3}_GCP`].RUNNING
        break
      default:
        return ''
    }

    const txt = StringUtils.replaceString(title, {
      '{{cost}}':
        potentialSaving === 0 ? 'cost' : `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
      '{{action}}': await this.getActionTitle(resourceData),
    })

    return txt
  }
}
