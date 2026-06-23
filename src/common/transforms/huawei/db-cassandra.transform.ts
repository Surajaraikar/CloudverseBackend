import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiCassandraTransform(
  db: any,
): ResourceDataInterface {
  const { id, name, created, status, regionId } = db
  return {
    cloudId: id,
    name,
    variant: db,
    regionId: regionId,
    resourceState:
      (status &&
        ResourceStateMapper.NON_RDS.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(created),
  }
}
