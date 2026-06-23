import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiGaussdbTransform(
  gaussdb: any,
): ResourceDataInterface {
  const { id, name, created, status, regionId } = gaussdb
  return {
    cloudId: id,
    name,
    variant: gaussdb,
    regionId: regionId,
    resourceState:
      (status &&
        ResourceStateMapper.GAUSSDB.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(created),
  }
}
