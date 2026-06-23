import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRdsDBSecurityGroupService } from './aws/aws.service'
import { RdsSecurityGroupService } from './rds-security-group.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsSecurityGroupService, AwsRdsDBSecurityGroupService],
  exports: [RdsSecurityGroupService],
})
export class RdsSecurityGroupModule {}
