import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiDnsTransform(dns: any): ResourceDataInterface {
  const { id, name, timestamp, regionId } = dns
  return {
    cloudId: id,
    name,
    variant: dns,
    regionId: regionId,
    resourceCreatedTime: new Date(timestamp),
  }
}
