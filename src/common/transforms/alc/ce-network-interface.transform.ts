import { DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeNetworkInterfaceTransform(
  networkInterface: DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet,
): ResourceDataInterface {
  const {
    networkInterfaceId,
    networkInterfaceName,
    zoneId,
    creationTime,
    status,
    regionId,
  } = networkInterface
  return {
    cloudId: networkInterfaceId,
    name: networkInterfaceName || networkInterfaceId,
    variant: networkInterface,
    regionId: regionId,
    zoneId: zoneId,
    resourceState:
      ResourceStateMapper.NETWORK_INTERFACE.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
