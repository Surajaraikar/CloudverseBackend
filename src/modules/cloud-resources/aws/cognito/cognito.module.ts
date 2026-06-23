import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { CognitoIdentityService } from '@modules/cloud-resources/aws/cognito/cognito-identity.service'
import { CognitoUserPoolService } from '@modules/cloud-resources/aws/cognito/cognito-user-pool.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    CognitoIdentityService,
    CognitoUserPoolService,
  ],
  exports: [CognitoIdentityService, CognitoUserPoolService],
})
export class CognitoModule {}
