import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchServerlessSAMLAuthService } from './os-serverless-saml-auth.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchServerlessSAMLAuthService],
  exports: [OpenSearchServerlessSAMLAuthService],
})
export class OpenSearchServerlessSAMLAuthModule {}
