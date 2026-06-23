import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function GcpObjectBucketTransform(
  file: any,
): ResourceDataInterface {
  const { id, name, timeCreated } = file
  return {
    cloudId: id,
    name: name,
    resourceCreatedTime: new Date(timeCreated),
    variant: file,
  }
}
