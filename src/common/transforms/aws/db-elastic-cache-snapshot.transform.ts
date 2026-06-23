import { Snapshot } from '@aws-sdk/client-elasticache'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsElastiCacheSnapshotTransform(
  snapshot: Snapshot,
): ResourceDataInterface {
  const {
    CacheClusterId,
    PreferredAvailabilityZone,
    SnapshotName,
    SnapshotStatus,
    CacheClusterCreateTime,
  } = snapshot
  return {
    cloudId: CacheClusterId,
    name: SnapshotName,
    variant: snapshot,
    resourceCreatedTime: CacheClusterCreateTime,
    resourceState:
      (SnapshotStatus &&
        ResourceStateMapper.ELASTIC_CACHE_SNAPSHOT.AWS[
          SnapshotStatus.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId:
      PreferredAvailabilityZone && PreferredAvailabilityZone?.slice(0, -1),
  }
}
