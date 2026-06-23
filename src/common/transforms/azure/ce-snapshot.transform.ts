import { Snapshot } from '@azure/arm-compute'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeSnapshotTransform(
  snapshot: Snapshot,
): ResourceDataInterface {
  const { id, name, timeCreated, diskState, location } = snapshot
  return {
    cloudId: id,
    name: name,
    variant: snapshot,
    resourceCreatedTime: timeCreated,
    resourceState:
      (diskState &&
        ResourceStateMapper.SNAPSHOT.AZURE[diskState.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId: location,
  }
}
