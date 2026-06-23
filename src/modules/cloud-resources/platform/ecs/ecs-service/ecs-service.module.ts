import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { EcsServiceService } from './ecs-service.service'
import { AwsEcsServiceService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [EcsServiceService, AwsEcsServiceService],
  exports: [EcsServiceService],
})
export class EcsServiceModule {}
