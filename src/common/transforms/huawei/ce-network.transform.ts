import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiCeNetworkTransform(
  network: any,
): ResourceDataInterface {
  const { id, name, regionId, status } = network

  return {
    cloudId: id,
    variant: network,
    name: name,
    regionId,
    resourceState:
      (status && ResourceStateMapper.VPC.HUAWEI[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
  }
}
