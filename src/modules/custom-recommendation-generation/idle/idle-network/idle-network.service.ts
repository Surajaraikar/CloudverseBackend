import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import _ from 'lodash'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { AWS_LOADBALANCER } from '@common/enums/aws-loadbalancer-enum'

@Injectable()
export class IdleNetwork extends GenerationBase {
  constructor() {
    super(ThresholdType.Idle, ThresholdCategoryEnum.NETWORK)
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.DELETE
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    if (resourceData) {
      const provider = await this.getCloudProvider(resourceData)
      if (provider == CloudProvider.AWS) {
        const { variant }: { variant: any } = resourceData
        if (variant && variant.Type == AWS_LOADBALANCER.APPLICATION || variant.Type == AWS_LOADBALANCER.NETWORK || variant.Type == AWS_LOADBALANCER.GATEWAY) {
          return _.sortBy(setting, [
            (rule) => rule?.thresholdResource?.position,
          ])
        }
      }
    }

    const rules = setting.filter(
      (item) =>
        item.thresholdResource.status &&
        item.thresholdResource.type !=
          ThresholdResourceEnum.NETWORK_REQUEST_COUNT,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_LOAD_BALANCER
  }
}
