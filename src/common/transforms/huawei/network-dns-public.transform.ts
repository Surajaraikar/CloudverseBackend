import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiDnsPublicTransform(
  dns: any,
): ResourceDataInterface {
  const { id, name, created_at, regionId, status } = dns
  return {
    cloudId: id,
    name,
    variant: dns,
    regionId: regionId,
    resourceCreatedTime: new Date(created_at),
    resourceState:
      (status &&
        ResourceStateMapper.NON_RDS.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
  }
}
