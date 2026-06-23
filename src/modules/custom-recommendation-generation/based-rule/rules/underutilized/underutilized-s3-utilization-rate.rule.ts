import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'

@Injectable()
export class S3UtilizationRateRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.S3_TOTAL_REQUEST)
  }

  async getPeriod(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<number> {
    const setting = await this.getSetting(resourceData, rule)
    const age = setting[ThresholdCategoryEnum.UNDERUTILIZED_S3]?.find(
      (item) => item.thresholdResource.type === ThresholdResourceEnum.S3_AGE,
    )
    return age?.value || (await super.getPeriod(resourceData, rule))
  }
}
