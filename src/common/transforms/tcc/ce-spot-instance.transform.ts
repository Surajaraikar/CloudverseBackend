import { CloudProvider } from '@prisma/client'
import TccUtils from '@utils/tcc.utils'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { TccCeSpotInstanceInterface } from '@common/interfaces/tencent/tcc-ce-spot-instance.interface'

export default function TccCeSpotInstanceTransform(
  instance: TccCeSpotInstanceInterface,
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
