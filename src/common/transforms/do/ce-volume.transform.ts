import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoCeVolumeInterface } from '../../interfaces/do'

export default function DoCeVolumeTransform(
  volume: DoCeVolumeInterface,
): ResourceDataInterface {
  const {
    id,
    name,
    region: { slug: regionId },
    created_at,
  } = volume
  return {
    name,
    cloudId: id,
    variant: volume,
    regionId,
    resourceCreatedTime: new Date(created_at),
  }
}
