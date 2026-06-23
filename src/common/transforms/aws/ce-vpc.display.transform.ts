import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { Vpc } from '@aws-sdk/client-ec2'
export default function AwsCeVpcDisplayTransform(
  vpc: Vpc,
): ResourceDataDisplayInterface {
  const { VpcId, Tags } = vpc
  return {
    cloudId: VpcId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || VpcId,
    tags: Tags?.map((i) => i.Value) || null,
  }
}
