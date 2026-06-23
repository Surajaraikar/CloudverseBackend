import { DoCeElasticIpInterface } from '../../interfaces/do'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function DoCeElasticIpTransform(
  elasticIp: DoCeElasticIpInterface,
): ResourceDataInterface {
  const {
    ip,
    region: { slug: regionId },
  } = elasticIp
  return {
    cloudId: ip,
    variant: elasticIp,
    regionId,
    name: ip,
  }
}
