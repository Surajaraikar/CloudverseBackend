import { CloudResourcesModule } from '@modules/cloud-resources/cloud-resources.module'
import { ThresholdSettingTenantModule } from '@modules/threshold-setting-tenant/threshold-setting-tenant.module'
import { Module } from '@nestjs/common'
import { BasedRuleModule } from '../based-rule/based-rule.module'
import { PurchasePlanningService } from './purchase-planning.service'
import { PurchasePlanningReservedInstance } from './reserved-instance/reserved-instance.service'
import { ThresholdSettingTenantTagModule } from '@modules/threshold-setting-tenant-tag/threshold-setting-tenant-tag.module'
import { PurchasePlanningNatGateway } from './nat-gateway/nat-gateway.service'
import { PurchasePlanningRDS } from './rds/rds.service'
import { PurchasePlanningK8S } from './k8s/k8s.service'
@Module({
  imports: [
    ThresholdSettingTenantModule,
    BasedRuleModule,
    CloudResourcesModule,
    ThresholdSettingTenantTagModule,
  ],
  providers: [
    PurchasePlanningService,
    PurchasePlanningReservedInstance,
    PurchasePlanningNatGateway,
    PurchasePlanningRDS,
    PurchasePlanningK8S,
  ],
  exports: [PurchasePlanningService],
})
export class PurchasePlanningModule {}
