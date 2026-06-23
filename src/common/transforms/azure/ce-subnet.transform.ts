import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { AzureCeSubnetInterface } from '../../interfaces/azure/azure-subnet.interface'

export default function AzureCeSubnetTransform(
  subnet: AzureCeSubnetInterface,
): ResourceDataInterface {
  const { id, name, location } = subnet

  return {
    cloudId: id,
    name,
    variant: subnet,
    regionId: location,
  }
}
