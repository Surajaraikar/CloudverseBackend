import { DescribeVpcsResponseBodyVpcsVpc } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeVpcTransform(
  vpc: DescribeVpcsResponseBodyVpcsVpc,
): ResourceDataInterface {
  const { vpcId, vpcName, status, creationTime, regionId } = vpc
  return {
    cloudId: vpcId,
    name: vpcName || vpcId,
    variant: vpc,
    regionId: regionId,
    resourceState: ResourceStateMapper.VPC.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
