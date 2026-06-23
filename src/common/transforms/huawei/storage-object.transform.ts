import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiObjectStorageTransform(
  bucket: any,
): ResourceDataInterface {
  const { name, created, regionId } = bucket
  return {
    cloudId: `${regionId}@${name}`,
    name,
    variant: bucket,
    regionId: regionId,
    resourceCreatedTime: new Date(created),
  }
}
