import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { Subnet } from '@azure/arm-network'

export default function AzureCeSubnetDisplayTransform(
  subnetwork: Subnet,
): ResourceDataDisplayInterface {
  const { id } = subnetwork
  return {
    cloudId: id as string,
    name: subnetwork.name,
    status: subnetwork.provisioningState,
  }
}
