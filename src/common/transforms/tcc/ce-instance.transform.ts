import { CloudProvider } from '@prisma/client'
import TccUtils from '@utils/tcc.utils'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccCeInstanceInterface } from '@common/interfaces/tencent/tcc-ce-instance.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function TccCeInstanceTransform(
  instance: TccCeInstanceInterface,
): ResourceDataInterface {
  const { InstanceId, InstanceState, InstanceName, Placement } = instance

  return {
    name: InstanceName || String(InstanceId),
    cloudId: String(InstanceId),
    variant: instance,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.TCC].CREATED_AT],
    ),
    resourceState:
      (InstanceState &&
        ResourceStateMapper.INSTANCE.TCC[InstanceState.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId: TccUtils.getRegionFromZone(Placement.Zone),
    zoneId: Placement.Zone,
  }
}
