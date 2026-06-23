import { Module } from '@nestjs/common'
import { GcpBackendService } from './gcp/gcp.service'
import { BackendService } from './backend.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [BackendService, GcpBackendService],
  exports: [BackendService],
})
export class BackendModule {}
