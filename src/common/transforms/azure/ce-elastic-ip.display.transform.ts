import { PublicIPAddress } from '@azure/arm-network'
import { ResourceDataDisplayInterface } from '../../../common/interfaces/resource-data.interface'
export default function AzureCeElasticIpDisplayTransform(
  elasticIp: PublicIPAddress,
): ResourceDataDisplayInterface {
  const { ipAddress, id, sku, tags } = elasticIp
  return {
    cloudId: id,
    networkType: 'public',
    ip: ipAddress || '',
    netmask: '',
    gateway: '',
    networkTier: sku.tier,
    tags: Object.values(tags || {}),
  }
}
