import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { CloudFormationStackSetService } from './cloudformation-stackset.service'
import { CloudFormationStackService } from '../cloudformation-stack/cloudformation-stack.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    CloudFormationStackSetService,
    CloudFormationStackService,
  ],
  exports: [CloudFormationStackService, CloudFormationStackSetService],
})
export class CloudformationStackSetModule {}
