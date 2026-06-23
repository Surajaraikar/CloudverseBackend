import { Module } from '@nestjs/common'
import { LoadBalancersService } from './load-balancers.service'
import { LoadBalancersResolver } from './load-balancers.resolver'
import { AwsCeLoadBalancerService } from './aws/aws.service'
import { AzureCeLoadBalancerService } from './azure/azure.service'
import { AlcCeLoadBalancerService } from './alc/alc.service'
import { TccCeLoadBalancerService } from './tcc/tcc.service'
import { SecurityModule } from '@modules/security/security.module'
import { DoCeLoadBalancerService } from './do/do.service'

@Module({
  imports: [SecurityModule],
  providers: [
    LoadBalancersResolver,
    LoadBalancersService,
    AwsCeLoadBalancerService,
    AzureCeLoadBalancerService,
    AlcCeLoadBalancerService,
    TccCeLoadBalancerService,
    DoCeLoadBalancerService,
  ],
  exports: [LoadBalancersService],
})
export class LoadBalancersModule {}
