import { CloudResourcesModule } from '@modules/cloud-resources/cloud-resources.module'
import { ThresholdSettingTenantModule } from '@modules/threshold-setting-tenant/threshold-setting-tenant.module'
import { Module } from '@nestjs/common'
import { BasedRuleModule } from '../based-rule/based-rule.module'
import { SpotVMService } from './vm/vm.service'
import { SpotRecommendationService } from './spot-recommendation.service'

@Module({
  imports: [
    ThresholdSettingTenantModule,
    BasedRuleModule,
    CloudResourcesModule,
  ],
  providers: [
    SpotVMService,
    SpotRecommendationService,
  ],
  exports: [SpotRecommendationService],
})
export class SpotRecommendationModule {}