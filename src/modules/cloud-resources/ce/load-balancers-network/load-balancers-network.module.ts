import { Module } from '@nestjs/common'
import { LoadBalancersNetworkService } from './load-balancers-network.service'
import { LoadBalancersNetworkResolver } from './load-balancers-network.resolver'
import { AlcCeLoadBalancerNetworkService } from './alc/alc.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    LoadBalancersNetworkResolver,
    LoadBalancersNetworkService,
    AlcCeLoadBalancerNetworkService,
  ],
  exports: [LoadBalancersNetworkService],
})
export class LoadBalancersNetworkModule {}
