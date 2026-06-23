import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { HuaweiLoadBalancersElasticIPsService } from './huawei/huawei.service'
import { LoadBalancerElasticIpsService } from './load-balancers-elastic-ips.service'

@Module({
  imports: [SecurityModule],
  providers: [
    LoadBalancerElasticIpsService,
    HuaweiLoadBalancersElasticIPsService,
  ],
  exports: [LoadBalancerElasticIpsService],
})
export class LoadBalancersElasticIpsModule {}
