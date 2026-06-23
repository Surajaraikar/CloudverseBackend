import { Vpc } from '@aws-sdk/client-ec2'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeVpcTransform(vpc: Vpc): ResourceDataInterface {
  const { VpcId, Tags } = vpc
  return {
    cloudId: VpcId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || VpcId,
    variant: vpc,
    regionId: (vpc as any)?.regionId,
  }
}
