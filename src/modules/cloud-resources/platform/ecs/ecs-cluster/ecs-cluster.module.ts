import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { EcsClusterService } from './ecs-cluster.service'
import { AwsEcsClusterService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [EcsClusterService, AwsEcsClusterService],
  exports: [EcsClusterService],
})
export class EcsClusterModule {}
