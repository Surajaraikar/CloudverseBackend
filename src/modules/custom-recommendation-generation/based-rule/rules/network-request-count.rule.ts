import { AWS_LOADBALANCER } from '@common/enums/aws-loadbalancer-enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import moment from 'moment'

@Injectable()
export class NetworkRequestCountRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.NETWORK_REQUEST_COUNT)
  }

  async validate(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const provider = await this.getCloudProvider(resourceData, rule)
    if (provider == CloudProvider.AWS) {
      const { variant }: { variant: any } = resourceData
      if (variant && variant.Type == AWS_LOADBALANCER.APPLICATION) {
        const period = await this.getPeriod(resourceData, rule)
        const observation = await this.prisma.thresholdObservation.findMany({
          where: {
            thresholdResource: {
              type: this.thresholdResource,
            },
            resourceDataId: resourceData.id,
            datetime: {
              lte: moment().toISOString(),
              gte: moment().subtract(period, 'days').toISOString(),
            },
          },
        })

        if (observation.length >= period) {
          const sumVal = observation.reduce((sum, item) => sum + item.value, 0)
          const avgVal = sumVal / observation.length
          if (avgVal <= rule.value) {
            return true
          }
        }

        return false
      }
    }
    return true
  }
}
