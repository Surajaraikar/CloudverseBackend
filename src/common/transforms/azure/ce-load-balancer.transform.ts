import { LoadBalancer } from '@azure/arm-network'
import { CloudProvider } from '@prisma/client'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeLoadBalancerTransform(
  balancer: LoadBalancer,
): ResourceDataInterface {
  const { id, name, location } = balancer

  return {
    cloudId: id as string,
    variant: balancer,
    name: name,
    regionId: location,
    resourceState:
      ResourceStateMapper.LOAD_BALANCER.AZURE[
        balancer[
          ResourceFieldMapper[CloudProvider.AZURE].STATUS
        ].toLocaleUpperCase()
      ],
  }
}
