import { Volume } from '@aws-sdk/client-ec2'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeVolumeTransform(
  volume: Volume,
): ResourceDataInterface {
  const { VolumeId, AvailabilityZone, Tags } = volume
  return {
    cloudId: VolumeId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || VolumeId,
    variant: volume,
    regionId: AvailabilityZone?.slice(0, -1),
  }
}
