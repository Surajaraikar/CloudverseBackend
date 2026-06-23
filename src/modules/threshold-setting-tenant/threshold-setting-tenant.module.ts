import { Module } from '@nestjs/common'
import { ThresholdSettingTenantService } from './threshold-setting-tenant.service'
import { ThresholdSettingTenantResolver } from './threshold-setting-tenant.resolver'
import { ThresholdSettingTenantComponentValidation } from './validations/threshold-setting-tenant-component.validation'

@Module({
  providers: [
    ThresholdSettingTenantResolver,
    ThresholdSettingTenantService,
    ThresholdSettingTenantComponentValidation,
  ],
  exports: [ThresholdSettingTenantService],
})
export class ThresholdSettingTenantModule {}
