import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { EcsTaskService } from './ecs-task.service'
import { AwsEcsTaskService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [EcsTaskService, AwsEcsTaskService],
  exports: [EcsTaskService],
})
export class EcsTaskModule {}
