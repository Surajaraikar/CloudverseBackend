import { NetworkInterface } from '@azure/arm-network'
import { CloudProvider } from '@prisma/client'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeNetworkInterfaceTransform(
  network: NetworkInterface,
): ResourceDataInterface {
  const { id, name, location } = network

  return {
    cloudId: id as string,
    variant: network,
    name: name,
    regionId: location,
    resourceState:
      ResourceStateMapper.NETWORK_INTERFACE.AZURE[
        network[
          ResourceFieldMapper[CloudProvider.AZURE].STATUS
        ].toLocaleUpperCase()
      ],
  }
}
