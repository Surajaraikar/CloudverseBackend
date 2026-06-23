import { VirtualNetwork } from '@azure/arm-network'
import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeNetworkDisplayTransform(
  network: VirtualNetwork,
): ResourceDataDisplayInterface {
  const { id, name, location } = network

  return {
    cloudId: id as string,
    variant: network,
    name: name,
    regionId: location,
    tags: Object.values(network.tags || {}),
  }
}
