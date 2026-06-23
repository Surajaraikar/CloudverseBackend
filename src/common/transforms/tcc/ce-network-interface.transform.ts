import { NetworkInterface } from 'tencentcloud-sdk-nodejs/tencentcloud/services/vpc/v20170312/vpc_models'

import TccUtils from '@utils/tcc.utils'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function TccCeNetworkInterfaceTransform(
  eni: NetworkInterface,
): ResourceDataInterface {
  const { NetworkInterfaceId, NetworkInterfaceName, Zone, State } = eni
  return {
    cloudId: NetworkInterfaceId,
    name: NetworkInterfaceName,
    variant: eni,
    zoneId: Zone,
    regionId: TccUtils.getRegionFromZone(Zone),
    resourceState:
      ResourceStateMapper.NETWORK_INTERFACE.TCC[State.toLocaleUpperCase()],
    resourceCreatedTime: new Date(eni[ResourceFieldMapper.TCC.CREATED_AT]),
  }
}
