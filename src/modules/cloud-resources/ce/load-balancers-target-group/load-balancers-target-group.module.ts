import { Module } from '@nestjs/common'
import { LoadBalancersTargetGroupService } from './load-balancers-target-group.service'
import { LoadBalancersTargetGroupResolver } from './load-balancers-target-group.resolver'
import { AwsCeLBTargetGroupService } from './aws/aws.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    LoadBalancersTargetGroupResolver,
    LoadBalancersTargetGroupService,
    AwsCeLBTargetGroupService,
  ],
  exports: [LoadBalancersTargetGroupService],
})
export class LoadBalancersTargetGroupModule {}
