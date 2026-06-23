import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiCeSubnetTransform(
  subnet: any,
): ResourceDataInterface {
  const { id, name, regionId, status } = subnet

  return {
    cloudId: id,
    name,
    variant: subnet,
    regionId,
    resourceState:
      (status &&
        ResourceStateMapper.SUBNET.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
  }
}
