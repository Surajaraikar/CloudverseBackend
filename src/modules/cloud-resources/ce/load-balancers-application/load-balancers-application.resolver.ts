import { Resolver } from '@nestjs/graphql'
import { LoadBalancersApplicationService } from './load-balancers-application.service'

@Resolver('LoadBalancersApplication')
export class LoadBalancersApplicationResolver {
  constructor(
    private readonly loadBalancersApplicationService: LoadBalancersApplicationService,
  ) {}
}
