import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function GcpObjectStorageTransform(
  bucket: any,
): ResourceDataInterface {
  const { id, name, timeCreated } = bucket
  return {
    cloudId: id,
    name: name,
    resourceCreatedTime: new Date(timeCreated),
    variant: bucket,
  }
}
