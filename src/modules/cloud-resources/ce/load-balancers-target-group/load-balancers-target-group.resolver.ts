import { Resolver } from '@nestjs/graphql'
import { LoadBalancersTargetGroupService } from './load-balancers-target-group.service'
import { LoadBalancersTargetGroup } from './entities/load-balancers-target-group.entity'

@Resolver(() => LoadBalancersTargetGroup)
export class LoadBalancersTargetGroupResolver {
  constructor(
    private readonly loadBalancersTargetGroupService: LoadBalancersTargetGroupService,
  ) {}
}
