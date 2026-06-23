import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiDdsTransform(dds: any): ResourceDataInterface {
  const { id, name, created, status, regionId } = dds
  return {
    cloudId: id,
    name,
    variant: dds,
    regionId: regionId,
    resourceState:
      (status && ResourceStateMapper.DDS.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(created),
  }
}
