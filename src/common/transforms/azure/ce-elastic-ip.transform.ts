import { PublicIPAddress } from '@azure/arm-network'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
export default function AzureCeElasticIpTransform(
  elasticIp: PublicIPAddress,
): ResourceDataInterface {
  const { id, name, ipAddress, location } = elasticIp
  return {
    name,
    cloudId: id || ipAddress,
    variant: elasticIp,
    regionId: location,
  }
}
