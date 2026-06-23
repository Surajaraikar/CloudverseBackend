import { Resolver } from '@nestjs/graphql'
import { LoadBalancersNetworkService } from './load-balancers-network.service'

@Resolver('LoadBalancersNetwork')
export class LoadBalancersNetworkResolver {
  constructor(
    private readonly loadBalancersNetworkService: LoadBalancersNetworkService,
  ) {}
}
