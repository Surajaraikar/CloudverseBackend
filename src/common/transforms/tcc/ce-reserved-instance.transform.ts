import { ReservedInstances } from 'tencentcloud-sdk-nodejs/tencentcloud/services/cvm/v20170312/cvm_models'

import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import TccUtils from '@utils/tcc.utils'

export default function TccCeReservedInstanceTransform(
  reservedInstance: ReservedInstances,
): ResourceDataInterface {
  const { ReservedInstanceId, ReservedInstanceName, Zone, StartTime, State } =
    reservedInstance

  return {
    cloudId: ReservedInstanceId,
    name: ReservedInstanceName,
    variant: reservedInstance,
    zoneId: Zone,
    regionId: TccUtils.getRegionFromZone(Zone),
    resourceCreatedTime: new Date(StartTime),
    resourceState:
      ResourceStateMapper.RESERVED_INSTANCE.TCC[State.toLocaleUpperCase()],
  }
}
