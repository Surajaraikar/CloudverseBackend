import { Volume } from '@aws-sdk/client-ec2'
import { StorageUnitEnum } from '../../enums/storage-unit.enum'
import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeVolumeDisplayTransform(
  volume: Volume,
): ResourceDataDisplayInterface {
  const { VolumeId, AvailabilityZone, Tags } = volume
  return {
    cloudId: VolumeId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || VolumeId,
    diskType: volume?.VolumeType || null,
    regionId: AvailabilityZone?.slice(0, -1),
    resourceCreatedTime: volume?.CreateTime || null,
    size: volume?.Size || null,
    unit: StorageUnitEnum.GB,
    tags: Tags?.map((i) => i.Value) || null,
  }
}
