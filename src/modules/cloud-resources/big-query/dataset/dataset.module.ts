import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { DatasetService } from './dataset.service'
import { GcpDataSetService } from './gcp/gcp.service'

@Module({
  imports: [SecurityModule],
  providers: [DatasetService, GcpDataSetService],
  exports: [DatasetService],
})
export class DatasetModule {}
