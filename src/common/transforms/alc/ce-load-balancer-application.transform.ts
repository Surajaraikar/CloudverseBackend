import { ListLoadBalancersResponseBodyLoadBalancers } from '@alicloud/alb20200616'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeLoadBalancerApplicationTransform(
  loadBalancer: ListLoadBalancersResponseBodyLoadBalancers,
): ResourceDataInterface {
  const {
    loadBalancerId,
    loadBalancerName,
    createTime,
    regionId,
    loadBalancerStatus,
  } = loadBalancer
  return {
    cloudId: loadBalancerId,
    name: loadBalancerName,
    variant: loadBalancer,
    regionId: regionId,
    resourceState:
      ResourceStateMapper.LOAD_BALANCER_APPLICATION.ALC[
        loadBalancerStatus.toLocaleUpperCase()
      ],
    resourceCreatedTime: new Date(createTime),
  }
}
