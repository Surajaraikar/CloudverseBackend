import TccUtils from '@utils/tcc.utils'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccCeVolumeInterface } from '@common/interfaces/tencent/tcc-ce-volume.interface'

export default function TccCeVolumeTransform(
  disk: TccCeVolumeInterface,
): ResourceDataInterface {
  const { DiskId, DiskName, Placement, DiskState, CreateTime } = disk
  return {
    cloudId: DiskId,
    name: DiskName,
    variant: disk,
    zoneId: Placement.Zone,
    regionId: TccUtils.getRegionFromZone(Placement.Zone),
    resourceState:
      ResourceStateMapper.VOLUME.TCC[DiskState.toLocaleUpperCase()],
    resourceCreatedTime: CreateTime && new Date(CreateTime),
  }
}
