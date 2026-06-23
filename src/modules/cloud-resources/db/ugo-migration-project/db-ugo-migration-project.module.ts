import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { UgoMigrationService } from './db-ugo-migration-project.service'
import { HuaweiUgoMigrationService } from './huawei/huawei.service'

@Module({
  imports: [SecurityModule],
  providers: [UgoMigrationService, HuaweiUgoMigrationService],
  exports: [UgoMigrationService],
})
export class UgoMigrationProjectModule {}
