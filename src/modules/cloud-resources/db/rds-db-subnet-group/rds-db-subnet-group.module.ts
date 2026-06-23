import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { RdsDbSubnetGroupService } from './rds-db-subnet-group.service'
import { AwsRdsDBSubnetGroupService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsDbSubnetGroupService, AwsRdsDBSubnetGroupService],
  exports: [RdsDbSubnetGroupService],
})
export class RdsDbSubnetGroupModule {}
