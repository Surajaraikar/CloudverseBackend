import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccCeLoadBalancerInterface } from '@common/interfaces/tencent/tcc-ce-load-balancer.interface'

export default function TccCeLoadBalancerTransform(
  loadBalancer: TccCeLoadBalancerInterface,
): ResourceDataInterface {
  const {
    LoadBalancerId,
    LoadBalancerName,
    MasterZone,
    Status,
    CreateTime,
    regionId,
  } = loadBalancer

  return {
    cloudId: LoadBalancerId,
    name: LoadBalancerName,
    variant: loadBalancer,
    regionId,
    zoneId: MasterZone?.Zone,
    resourceState: Status
      ? ResourceStateMapper.LOAD_BALANCER.TCC[Status.toString()]
      : ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(CreateTime),
  }
}
