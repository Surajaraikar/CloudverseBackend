import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsClusterSnapshotTransform(
  dbClusterSnapshot: any,
): ResourceDataInterface {
  const {
    DBClusterSnapshotIdentifier,
    Status,
    regionId,
    SnapshotCreateTime,
    TagList,
  } = dbClusterSnapshot
  return {
    cloudId: DBClusterSnapshotIdentifier,
    name:
      TagList?.find((i) => i.Key === 'Name')?.Value ||
      DBClusterSnapshotIdentifier,
    variant: dbClusterSnapshot,
    resourceCreatedTime: SnapshotCreateTime,
    resourceState:
      (Status &&
        ResourceStateMapper.RDS_CLUSTER_SNAPSHOT.AWS[
          Status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: regionId,
  }
}
