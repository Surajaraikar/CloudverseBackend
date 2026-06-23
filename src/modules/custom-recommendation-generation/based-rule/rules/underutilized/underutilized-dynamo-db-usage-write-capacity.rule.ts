import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'

@Injectable()
export class UnderutilizedDynamoDbUsageWriteCapacityRule extends BasedRuleBase {
  constructor() {
    super(ThresholdResourceEnum.DYNAMO_DB_USAGE_WRITE_CAPACITY)
  }

  async getPeriod(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): Promise<number> {
    const setting = await this.getSetting(resourceData, rule)
    const dynamoDbAge = setting[
      ThresholdCategoryEnum.UNDERUTILIZED_DYNAMO_DB
    ].find(
      (item) =>
        item.thresholdResource.type ==
        ThresholdResourceEnum.UNDERUTILIZED_DYNAMO_DB_AGE,
    )
    return dynamoDbAge?.value || (await super.getPeriod(resourceData, rule))
  }
}
