import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function GcpBackendTransform(
  backend: any,
): ResourceDataInterface {
  const { name, id, creationTimestamp } = backend
  return {
    cloudId: id,
    name: name,
    variant: backend,
    resourceCreatedTime: new Date(creationTimestamp),
  }
}
