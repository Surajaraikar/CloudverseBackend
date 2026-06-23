import { DescribeDisksResponseBodyDisksDisk } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeVolumeTransform(
  disk: DescribeDisksResponseBodyDisksDisk,
): ResourceDataInterface {
  const { diskId, diskName, regionId, status, zoneId, creationTime } = disk
  return {
    cloudId: diskId,
    name: diskName || diskId,
    variant: disk,
    regionId: regionId,
    zoneId: zoneId,
    resourceState: ResourceStateMapper.VOLUME.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
