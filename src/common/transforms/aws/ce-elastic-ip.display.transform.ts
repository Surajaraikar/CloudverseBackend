import { Address } from '@aws-sdk/client-ec2'
import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeElasticIpDisplayTransform(
  address: Address,
): ResourceDataDisplayInterface {
  const { PublicIp, Tags } = address
  return {
    cloudId: PublicIp,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || PublicIp,
    regionId: address?.NetworkBorderGroup || null,
    domain: address?.Domain || null,
    allocationId: address?.AllocationId || null,
    associationId: address.AssociationId || null,
    publicIpv4Pool: address.PublicIpv4Pool || null,
    privateIpAddress: address.PrivateIpAddress || null,
    networkBorderGroup: address.NetworkBorderGroup || null,
    networkInterfaceId: address.NetworkInterfaceId || null,
    tags: Tags?.map((i) => i.Value) || null,
    ip: PublicIp,
  }
}
