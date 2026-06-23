import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiCeImageTransform(
  image: any,
): ResourceDataInterface {
  const { id, name, regionId, status, created_at } = image
  return {
    cloudId: id,
    variant: image,
    name: name,
    regionId,
    resourceState:
      (status &&
        ResourceStateMapper.IMAGE.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(created_at),
  }
}
