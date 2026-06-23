import { Address } from '@aws-sdk/client-ec2'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeElasticIpTransform(
  address: Address,
): ResourceDataInterface {
  const { PublicIp, Tags, AllocationId } = address
  return {
    cloudId: AllocationId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || PublicIp,
    variant: address,
    regionId: (address as any)?.regionId,
  }
}
