import { DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer } from '@alicloud/slb20140515'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeLoadBalancerNetworkTransform(
  loadBalancer: DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer,
): ResourceDataInterface {
  const {
    LoadBalancerId,
    LoadBalancerName,
    CreateTime,
    RegionId,
    LoadBalancerStatus,
  } = loadBalancer
  return {
    cloudId: LoadBalancerId,
    name: LoadBalancerName,
    variant: loadBalancer,
    regionId: RegionId,
    resourceState:
      ResourceStateMapper.LOAD_BALANCER_NETWORK.ALC[
        LoadBalancerStatus.toLocaleUpperCase()
      ],
    resourceCreatedTime: new Date(CreateTime),
  }
}
