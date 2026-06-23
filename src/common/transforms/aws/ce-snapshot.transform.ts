import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function AwsCeSnapshotTransform(
  snapshot: any,
): ResourceDataInterface {
  const { SnapshotId, Tags, StartTime, State } = snapshot
  return {
    cloudId: SnapshotId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || SnapshotId,
    variant: snapshot,
    resourceCreatedTime: StartTime,
    resourceState:
      State && ResourceStateMapper.SNAPSHOT.AWS[State.toLocaleUpperCase()],
    regionId: snapshot?.regionId || '',
  }
}
