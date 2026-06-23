import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { DoCeImageInterface } from '../../interfaces/do'

export default function DoCeImageDisplayTransform(
  image: DoCeImageInterface,
): ResourceDataDisplayInterface {
  const { id, name, distribution, description, size_gigabytes } = image
  return {
    name: name || String(id),
    cloudId: id.toString(),
    variant: image,
    distribution,
    description,
    diskSize: size_gigabytes.toString(),
  }
}
