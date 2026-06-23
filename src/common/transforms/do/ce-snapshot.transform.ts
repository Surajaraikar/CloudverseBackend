import { DoCeSnapshotInterface } from '../../interfaces/do/do-ce-snapshot.interface'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function DoCeSnapshotTransform(
  snapshot: DoCeSnapshotInterface,
): ResourceDataInterface {
  const { id, name, regions, created_at } = snapshot
  return {
    cloudId: id,
    name,
    regionId: regions[0],
    resourceCreatedTime: new Date(created_at),
    variant: snapshot,
  }
}
