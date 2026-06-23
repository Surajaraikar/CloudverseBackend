import { FileShare } from '@azure/arm-storage'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureStorageFileShareTransform(
  fileShare: FileShare & { location: string },
): ResourceDataInterface {
  const { id, name, leaseState, accessTierChangeTime } = fileShare
  return {
    cloudId: id,
    name: name || id,
    variant: fileShare,
    resourceCreatedTime: accessTierChangeTime,
    resourceState:
      (leaseState &&
        ResourceStateMapper.FILE_STORAGE.AZURE[
          leaseState.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: fileShare?.location,
  }
}
