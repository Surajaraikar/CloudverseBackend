import { Module } from '@nestjs/common'
import { ThresholdSettingTenantTagService } from './threshold-setting-tenant-tag.service'

@Module({
  providers: [ThresholdSettingTenantTagService],
  exports: [ThresholdSettingTenantTagService],
})
export class ThresholdSettingTenantTagModule {}
