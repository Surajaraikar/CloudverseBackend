import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRdsOptionGroupService } from './aws/aws.service'
import { RdsDbOptionGroupService } from './rds-db-option-group.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsDbOptionGroupService, AwsRdsOptionGroupService],
  exports: [RdsDbOptionGroupService],
})
export class RdsDbOptionGroupModule {}
