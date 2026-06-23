import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'

export default function GcpCeImageDisplayTransform(
  imageInfo: any,
): ResourceDataDisplayInterface {
  if (imageInfo)
    return {
      cloudId: null,
      os: imageInfo.os,
      distribution: imageInfo.os,
      name: imageInfo.name,
    }
  return null
}
