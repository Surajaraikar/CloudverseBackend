import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { CloudFormationStackService } from '@modules/cloud-resources/aws/cloudformation/cloudformation-stack/cloudformation-stack.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, CloudFormationStackService],
  exports: [CloudFormationStackService],
})
export class CloudFormationStackModule {}
