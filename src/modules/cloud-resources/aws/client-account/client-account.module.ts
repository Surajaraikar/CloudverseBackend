import { Module } from '@nestjs/common'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'

@Module({
  imports: [SecurityService, ClientAccountService],
  providers: [],
  exports: [ClientAccountService],
})
export class ClientAccountModule {}
