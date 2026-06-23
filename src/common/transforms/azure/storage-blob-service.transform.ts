import { BlobServiceProperties } from '@azure/arm-storage'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureBlobServiceStorageTransform(
  blobServiceStorage: BlobServiceProperties & { location: string },
): ResourceDataInterface {
  const { id, name } = blobServiceStorage
  return {
    cloudId: id,
    name: name,
    variant: blobServiceStorage,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: blobServiceStorage?.location,
  }
}
