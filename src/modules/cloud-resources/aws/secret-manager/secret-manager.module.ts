import { Module } from '@nestjs/common'
import { SecretManagerService } from '@modules/cloud-resources/aws/secret-manager/secret-manager.service'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'

@Module({
  imports: [SecurityModule],
  providers: [SecretManagerService, ClientAccountService],
  exports: [SecretManagerService],
})
export class SecretManagerModule {}
