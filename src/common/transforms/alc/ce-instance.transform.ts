import { DescribeInstancesResponseBodyInstancesInstance } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeInstanceTransform(
  instance: DescribeInstancesResponseBodyInstancesInstance,
): ResourceDataInterface {
  const { instanceId, instanceName, regionId, status, zoneId, creationTime } =
    instance
  return {
    cloudId: instanceId,
    name: instanceName,
    variant: instance,
    regionId: regionId,
    zoneId: zoneId,
    resourceState: ResourceStateMapper.INSTANCE.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
