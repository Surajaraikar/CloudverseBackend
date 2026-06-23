import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { DoCeElasticIpInterface } from '../../interfaces/do'

export default function DoCeElasticIpDisplayTransform(
  elasticIp: DoCeElasticIpInterface,
): ResourceDataDisplayInterface {
  const {
    ip,
    region: { slug: regionId },
  } = elasticIp
  return {
    cloudId: ip,
    variant: elasticIp,
    regionId,
    name: ip,
    ip: ip,
  }
}
