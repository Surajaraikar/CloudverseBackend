import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import moment from 'moment'

@Injectable()
export class SnapshotAgeRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.SNAPSHOT_AGE)
  }

  async validate(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const age = rule.value
    const createdTimeSnapshot = await this.getCreatedTimeSnapshot(
      resourceData,
      rule,
    )
    if (createdTimeSnapshot) {
      const today = moment()
      const snapshotDate = moment(createdTimeSnapshot)
      const diffDays = today.diff(snapshotDate, 'days')
      if (diffDays >= age) {
        return true
      }
    }

    return false
  }

  async getCreatedTimeSnapshot(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ) {
    const cloudProvider = await this.getCloudProvider(resourceData, rule)
    const variant = resourceData.variant
    switch (cloudProvider) {
      case CloudProvider.AWS: {
        const time =
          (variant as any)?.SnapshotCreateTime || (variant as any)?.StartTime
        return time
      }
      case CloudProvider.GCP: {
        const time =
          (variant as any)?.creationTimestamp || (variant as any)?.creationTimestamp
        return time
      }

      case CloudProvider.AZURE:
        return (variant as any)?.timeCreated

      default:
        return undefined
    }
  }
}
