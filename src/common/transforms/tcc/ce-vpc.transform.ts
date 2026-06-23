import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccCeNetworkInterface } from '@common/interfaces/tencent/tcc-ce-vpc.interface'

export default function TccCeVpcTransform(
  vpc: TccCeNetworkInterface,
): ResourceDataInterface {
  const { VpcId, VpcName, CreatedTime, regionId } = vpc
  return {
    cloudId: VpcId,
    name: VpcName,
    variant: { ...vpc, regionId },
    regionId,
    resourceCreatedTime: new Date(CreatedTime),
  }
}
