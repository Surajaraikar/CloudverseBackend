import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { StorageAccount } from '@azure/arm-storage'

export default function AzureObjectStorageTransform(
  objectStorage: StorageAccount,
): ResourceDataInterface {
  const { id, name, location, creationTime } = objectStorage

  return {
    cloudId: id as string,
    variant: objectStorage,
    name: name,
    regionId: location,
    resourceCreatedTime: creationTime
      ? new Date(objectStorage.creationTime)
      : undefined,
  }
}
