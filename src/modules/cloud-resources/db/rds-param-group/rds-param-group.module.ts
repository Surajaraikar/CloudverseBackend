import { Module } from '@nestjs/common'
import { RdsParamGroupService } from './rds-param-group.service'
import { RdsParamGroupResolver } from './rds-param-group.resolver'
import { AwsRdsParamGroupService } from './aws/aws.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    RdsParamGroupResolver,
    RdsParamGroupService,
    AwsRdsParamGroupService,
  ],
  exports: [RdsParamGroupService],
})
export class RdsParamGroupModule {}
