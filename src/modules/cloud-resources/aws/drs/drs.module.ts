import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { DrsSourceServerService } from '@modules/cloud-resources/aws/drs/drs-source-server.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, DrsSourceServerService],
  exports: [DrsSourceServerService],
})
export class DrsModule {}
