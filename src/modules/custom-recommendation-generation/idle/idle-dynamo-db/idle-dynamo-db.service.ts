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
export class IdleDynamoDb extends GenerationBase {
  constructor() {
    super(ThresholdType.IdlePaaS, ThresholdCategoryEnum.DYNAMO_DB)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.DYNAMO_DB_DELETE
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.DYNAMO_DB) {
      const setting = await this.getSetting()
      const dynamoDbSetting = setting[ThresholdCategoryEnum.DYNAMO_DB]
      if (dynamoDbSetting.length) {
        const dynamoDbAge = dynamoDbSetting.find(
          (item) =>
            item.thresholdResource.type == ThresholdResourceEnum.DYNAMO_DB_AGE,
        )
        if (dynamoDbAge) {
          return dynamoDbAge.value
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
        item.thresholdResource.type != ThresholdResourceEnum.DYNAMO_DB_AGE,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_DYNAMO_DB
  }
}
