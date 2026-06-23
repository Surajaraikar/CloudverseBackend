import { DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer } from '@alicloud/slb20140515'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeLoadBalancerTransform(
  loadBalancer: DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer,
): ResourceDataInterface {
  const {
    loadBalancerId,
    loadBalancerName,
    createTime,
    regionId,
    slaveZoneId,
    loadBalancerStatus,
  } = loadBalancer
  return {
    cloudId: loadBalancerId,
    name: loadBalancerName,
    variant: loadBalancer,
    regionId: regionId,
    zoneId: slaveZoneId,
    resourceState:
      ResourceStateMapper.LOAD_BALANCER.ALC[
        loadBalancerStatus.toLocaleUpperCase()
      ],
    resourceCreatedTime: new Date(createTime),
  }
}
