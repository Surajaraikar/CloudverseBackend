import { Logger } from '@nestjs/common'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

const logger = new Logger('HuaweiCeVolumeTransform')

export default function HuaweiCeVolumeTransform(
  volume: any,
): ResourceDataInterface {
  const { id, name, created_at, status, regionId, availability_zone } = volume
  return {
    name,
    cloudId: id,
    variant: volume,
    resourceCreatedTime: new Date(created_at),
    resourceState:
      (status &&
        ResourceStateMapper.VOLUME.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
    zoneId: availability_zone,
  }
}
