import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { DoCeImageInterface } from '../../interfaces/do'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function DoCeImageTransform(
  image: DoCeImageInterface,
): ResourceDataInterface {
  const { id, name, status, created_at, regions } = image
  return {
    cloudId: id.toString(),
    name: name || String(id),
    variant: image,
    resourceCreatedTime: new Date(created_at),
    regionId: regions.length > 0 && regions[0],
    resourceState:
      (status && ResourceStateMapper.IMAGE.DO[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
  }
}
