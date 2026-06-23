import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { AmplifyAppService } from '@modules/cloud-resources/aws/amplify/amplify-app.service'
import { AmplifyBranchService } from '@modules/cloud-resources/aws/amplify/amplify-branch.service'
import { AmplifyDomainService } from '@modules/cloud-resources/aws/amplify/amplify-domain.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    AmplifyAppService,
    AmplifyBranchService,
    AmplifyDomainService,
  ],
  exports: [AmplifyAppService, AmplifyBranchService, AmplifyDomainService],
})
export class AmplifyModule {}
