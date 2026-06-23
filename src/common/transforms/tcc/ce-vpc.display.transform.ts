import { ResourceDataDisplayInterface } from '@common/interfaces/resource-data.interface'
import { TccCeNetworkInterface } from '@common/interfaces/tencent/tcc-ce-vpc.interface'

export default function TccCeVpcDisplayTransform(
  vpc: TccCeNetworkInterface,
): ResourceDataDisplayInterface {
  const { VpcId, VpcName, regionId } = vpc

  return {
    cloudId: VpcId,
    name: VpcName,
    variant: vpc,
    regionId,
    tags: vpc.TagSet.map((tag) => tag.Value),
  }
}
