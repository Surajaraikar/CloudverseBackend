import { Disk } from '@azure/arm-compute'
import { CloudProvider } from '@prisma/client'
import { ResourceFieldMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function AzureCeVolumeTransform(
  volume: Disk,
): ResourceDataInterface {
  const { id, name, location } = volume
  return {
    cloudId: id,
    variant: volume,
    name,
    regionId: location,
    resourceCreatedTime: new Date(
      volume[ResourceFieldMapper[CloudProvider.AZURE].CREATED_AT],
    ),
  }
}
