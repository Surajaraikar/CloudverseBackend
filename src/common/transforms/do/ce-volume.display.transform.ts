import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { DoCeVolumeInterface } from '../../interfaces/do'

export default function DoCeVolumeDisplayTransform(
  volume: DoCeVolumeInterface,
): ResourceDataDisplayInterface {
  const {
    id,
    name,
    region: { slug: regionId },
    size_gigabytes,
    tags,
  } = volume
  return {
    name,
    cloudId: id,
    variant: volume,
    regionId,
    size: size_gigabytes,
    unit: 'GB',
    tags,
  }
}
