import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchServerlessEncryptionPolicyService } from './os-serverless-encryption-policy.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    OpenSearchServerlessEncryptionPolicyService,
  ],
  exports: [OpenSearchServerlessEncryptionPolicyService],
})
export class OpenSearchServerlessEncryptionPolicyModule {}
