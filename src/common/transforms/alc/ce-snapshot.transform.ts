import { DescribeSnapshotsResponseBodySnapshotsSnapshot } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeSnapshotTransform(
  snapshot: DescribeSnapshotsResponseBodySnapshotsSnapshot,
): ResourceDataInterface {
  const { snapshotId, snapshotName, creationTime, status, regionId } = snapshot
  return {
    cloudId: snapshotId,
    name: snapshotName || snapshotId,
    variant: snapshot,
    regionId,
    resourceState: ResourceStateMapper.SNAPSHOT.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
