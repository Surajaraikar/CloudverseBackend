import { Resolver } from '@nestjs/graphql'
import { LoadBalancersService } from './load-balancers.service'
import { LoadBalancer } from './entities/load-balancer.entity'

@Resolver(() => LoadBalancer)
export class LoadBalancersResolver {
  constructor(private readonly loadBalancersService: LoadBalancersService) {}
}
