import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { EcsContainerInstanceService } from './ecs-container-instance.service'
import { AwsEcsContainerInstanceService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [EcsContainerInstanceService, AwsEcsContainerInstanceService],
  exports: [EcsContainerInstanceService],
})
export class EcsContainerInstanceModule {}
