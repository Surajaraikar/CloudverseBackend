import { FileSystemDescription } from '@aws-sdk/client-efs'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsStorageFileSystemTransform(
  fileSystemDescription: FileSystemDescription,
): ResourceDataInterface {
  const {
    CreationTime,
    AvailabilityZoneName,
    FileSystemId,
    Name,
    LifeCycleState,
  } = fileSystemDescription
  return {
    cloudId: FileSystemId,
    name: Name || fileSystemDescription.FileSystemId,
    variant: fileSystemDescription,
    resourceCreatedTime: CreationTime,
    resourceState:
      (LifeCycleState &&
        ResourceStateMapper.FILE_STORAGE.AWS[
          LifeCycleState.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZoneName,
    regionId: AvailabilityZoneName?.slice(0, -1),
  }
}
