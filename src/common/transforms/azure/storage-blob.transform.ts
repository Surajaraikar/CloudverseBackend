import { BlobContainer } from '@azure/arm-storage'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureBlobStorageTransform(
  blobStorage: BlobContainer & { location: string },
): ResourceDataInterface {
  const { id, name, leaseState, lastModifiedTime } = blobStorage
  return {
    cloudId: id,
    name: name,
    variant: blobStorage,
    resourceCreatedTime: lastModifiedTime,
    resourceState:
      (leaseState &&
        ResourceStateMapper.BLOB_STORAGE.AZURE[
          leaseState.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: blobStorage?.location,
  }
}
