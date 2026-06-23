import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { DBSnapshot } from '@aws-sdk/client-rds'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsSnapshotTransform(
  dbSnapshot: DBSnapshot,
): ResourceDataInterface {
  const {
    DBSnapshotIdentifier,
    Status,
    AvailabilityZone,
    SnapshotCreateTime,
    TagList,
  } = dbSnapshot
  return {
    cloudId: DBSnapshotIdentifier,
    name: TagList?.find((i) => i.Key === 'Name')?.Value || DBSnapshotIdentifier,
    variant: dbSnapshot,
    resourceCreatedTime: SnapshotCreateTime,
    resourceState:
      (Status &&
        ResourceStateMapper.RDS_SNAPSHOT.AWS[Status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZone,
    regionId: AvailabilityZone?.slice(0, -1),
  }
}
