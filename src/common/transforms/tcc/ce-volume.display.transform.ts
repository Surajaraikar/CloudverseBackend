import TccUtils from '@utils/tcc.utils'
import { StorageUnitEnum } from '@common/enums/storage-unit.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataDisplayInterface } from '@common/interfaces/resource-data.interface'
import { TccCeVolumeInterface } from '@common/interfaces/tencent/tcc-ce-volume.interface'

export default function TccCeVolumeDisplayTransform(
  disk: TccCeVolumeInterface,
): ResourceDataDisplayInterface {
  const { DiskId, DiskName, Placement, DiskState, CreateTime } = disk
  return {
    cloudId: DiskId,
    name: DiskName,
    size: disk.DiskSize,
    unit: StorageUnitEnum.GB,
    diskType: disk.DiskType,
    zoneId: Placement.Zone,
    regionId: TccUtils.getRegionFromZone(Placement.Zone),
    resourceState:
      ResourceStateMapper.VOLUME.TCC[DiskState.toLocaleUpperCase()],
    resourceCreatedTime: CreateTime && new Date(CreateTime),
    tags: disk.Tags.map((t) => t.Value),
  }
}
