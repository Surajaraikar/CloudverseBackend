import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { EcsTaskDefinitionService } from './ecs-task.service'
import { AwsEcsTaskDefinitionService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [EcsTaskDefinitionService, AwsEcsTaskDefinitionService],
  exports: [EcsTaskDefinitionService],
})
export class EcsTaskDefinitionModule {}
