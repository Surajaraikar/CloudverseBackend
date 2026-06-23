import { DescribeInstancesResponseBodyInstancesInstance } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeReservedInstanceTransform(
  reservedInstance: DescribeInstancesResponseBodyInstancesInstance,
): ResourceDataInterface {
  const {
    reservedInstanceId,
    reservedInstanceName,
    regionId,
    status,
    zoneId,
    creationTime,
  } = reservedInstance
  return {
    cloudId: reservedInstanceId,
    name: reservedInstanceName,
    variant: reservedInstance,
    regionId: regionId,
    zoneId: zoneId,
    resourceState:
      ResourceStateMapper.RESERVED_INSTANCE.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
