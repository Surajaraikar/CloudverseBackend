import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { Injectable } from '@nestjs/common'
import { ThresholdCategory } from '@prisma/client'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { CloudProvider, ResourceData } from '@prisma/client'
import moment from 'moment'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'


@Injectable()
export class IdleK8sCPUUtilizationRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.IDLE_K8S_CPU_UTILIZATION)
  }

    async validate(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<boolean> {
    const provider = await this.getCloudProvider(resourceData, rule)
        const period = await this.getPeriod(resourceData, rule)
        const observation = await this.prisma.thresholdObservation.findMany({
          where: {
            thresholdResource: {
              type: ThresholdResourceEnum.COMPUTE_CPU_UTILIZATION,
            },
            resourceDataId: resourceData.id,
            datetime: {
              lte: moment().startOf('day').toISOString(),
              gte: moment().subtract(period, 'days').startOf('day').toISOString(),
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
  async getPeriod(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<number> {
    const setting = await this.getSetting(resourceData, rule)
    const age = setting[ThresholdCategoryEnum.IDLE_K8S].find(
      (item) => item.thresholdResource.type == ThresholdResourceEnum.IDLE_K8S_AGE,
    )
    return age?.value || (await super.getPeriod(resourceData, rule))
  }
}
