import { Module } from '@nestjs/common'
import { BigQueryTableService } from './table.service'
import { GcpBigQueryTableService } from './gcp/gcp.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [BigQueryTableService, GcpBigQueryTableService],
  exports: [BigQueryTableService],
})
export class BigQueryTableModule {}
