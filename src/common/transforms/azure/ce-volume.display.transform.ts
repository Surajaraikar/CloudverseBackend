import { Disk } from '@azure/arm-compute'
import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeVolumeDisplayTransform(
  volume: Disk,
): ResourceDataDisplayInterface {
  const { id, name, diskSizeGB, location, tags } = volume
  return {
    name,
    cloudId: id,
    variant: volume,
    regionId: location,
    size: diskSizeGB,
    unit: 'GB',
    diskType: volume.sku?.name,
    tags: Object.values(tags || {}),
  }
}
