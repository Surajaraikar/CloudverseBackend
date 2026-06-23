import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRdsClusterParamGroupService } from './aws/aws.service'
import { RdsClusterParamGroupService } from './rds-cluster-param-group.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsClusterParamGroupService, AwsRdsClusterParamGroupService],
  exports: [RdsClusterParamGroupService],
})
export class RdsClusterParamGroupModule {}
