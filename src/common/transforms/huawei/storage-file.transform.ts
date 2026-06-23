import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiFileStorageTransform(
  sfs: any,
): ResourceDataInterface {
  const { id, name, created_at, regionId, status, availability_zone } = sfs
  return {
    cloudId: id,
    name: name || id,
    variant: sfs,
    regionId,
    resourceCreatedTime: new Date(created_at),
    resourceState:
      (status &&
        ResourceStateMapper.FILE_STORAGE.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: availability_zone,
  }
}
