import { DescribeDedicatedHostsResponseBodyDedicatedHostsDedicatedHost } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeHostTransform(
  host: DescribeDedicatedHostsResponseBodyDedicatedHostsDedicatedHost,
): ResourceDataInterface {
  const {
    dedicatedHostId,
    dedicatedHostName,
    status,
    creationTime,
    regionId,
    zoneId,
  } = host
  return {
    cloudId: dedicatedHostId,
    name: dedicatedHostName,
    variant: host,
    zoneId: zoneId,
    regionId: regionId,
    resourceState: ResourceStateMapper.HOST.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
