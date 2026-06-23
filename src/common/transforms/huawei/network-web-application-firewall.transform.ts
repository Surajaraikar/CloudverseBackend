import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiWafTransform(waf: any): ResourceDataInterface {
  const { id, name, timestamp, regionId } = waf
  return {
    cloudId: id,
    name,
    variant: waf,
    regionId: regionId,
    resourceCreatedTime: new Date(timestamp),
  }
}
