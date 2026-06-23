import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoCeLoadBalancerInterface } from '../../interfaces/do'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function DoCeLoadBalancerTransform(
  loadBalancer: DoCeLoadBalancerInterface,
): ResourceDataInterface {
  const {
    id,
    name,
    status,
    region: { slug: regionId },
  } = loadBalancer
  return {
    name: name || String(id),
    cloudId: id.toString(),
    variant: loadBalancer,
    resourceCreatedTime: new Date(
      loadBalancer[ResourceFieldMapper[CloudProvider.DO].CREATED_AT],
    ),
    resourceState:
      (status &&
        ResourceStateMapper.LOAD_BALANCER.DO[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
