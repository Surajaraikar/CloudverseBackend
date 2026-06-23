import { Module } from '@nestjs/common'
import { LoadBalancersApplicationService } from './load-balancers-application.service'
import { LoadBalancersApplicationResolver } from './load-balancers-application.resolver'
import { AlcCeLoadBalancerApplicationService } from './alc/alc.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    LoadBalancersApplicationResolver,
    LoadBalancersApplicationService,
    AlcCeLoadBalancerApplicationService,
  ],
  exports: [LoadBalancersApplicationService],
})
export class LoadBalancersApplicationModule {}
