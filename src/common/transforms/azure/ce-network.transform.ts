import { VirtualNetwork } from '@azure/arm-network'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeNetworkTransform(
  network: VirtualNetwork,
): ResourceDataInterface {
  const { id, name, location } = network

  return {
    cloudId: id as string,
    variant: network,
    name: name,
    regionId: location,
  }
}
