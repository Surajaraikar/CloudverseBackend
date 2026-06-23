import { Zone } from '@azure/arm-dns'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureNetworkDNSZoneTransform(
  zone: Zone,
): ResourceDataInterface {
  const { id, name, location } = zone
  return {
    cloudId: id,
    name: name,
    variant: zone,
    regionId: location === 'global' ? undefined : location,
  }
}
