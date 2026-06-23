import { Logger } from '@nestjs/common'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

const logger = new Logger('HuaweiCeInstanceTransform')

export default function HuaweiCeInstanceTransform(
  instance: any,
): ResourceDataInterface {
  const { id, name, created, status, regionId } = instance
  return {
    name: name,
    cloudId: id,
    variant: instance,
    resourceCreatedTime: new Date(created),
    resourceState:
      (status &&
        ResourceStateMapper.INSTANCE.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
    zoneId: instance['OS-EXT-AZ:availability_zone'],
  }
}
