import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import moment from 'moment'

@Injectable()
export class IdleLoadBalancerSnatConnectionCountRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.LOAD_BALANCER_SNAT)
  }

  async validate(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const provider = await this.getCloudProvider(resourceData, rule)
    if (provider == CloudProvider.AZURE || provider == CloudProvider.AWS || provider == CloudProvider.GCP) {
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
    else{
      return false
    }
    return true
  }

    async getPeriod(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<number> {
   
    return 2 || (await super.getPeriod(resourceData, rule))
  }
}
