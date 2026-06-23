import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccObjectStorageInterface } from '@common/interfaces/tencent/tcc-object-storage.interface'

export default function TccObjectStorageTransform(
  bucket: TccObjectStorageInterface,
): ResourceDataInterface {
  const { Name, Location, CreationDate } = bucket
  return {
    cloudId: `${Location}@${Name}`,
    name: Name,
    variant: bucket,
    regionId: Location,
    resourceCreatedTime: new Date(CreationDate),
  }
}
