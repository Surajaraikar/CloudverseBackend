import { CacheCluster } from '@aws-sdk/client-elasticache'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsElastiCacheClusterTransform(
  cacheCluster: CacheCluster,
): ResourceDataInterface {
  const {
    CacheClusterId,
    CacheClusterStatus,
    PreferredAvailabilityZone,
    CacheClusterCreateTime,
  } = cacheCluster
  return {
    name: CacheClusterId,
    cloudId: CacheClusterId,
    variant: cacheCluster,
    resourceCreatedTime: CacheClusterCreateTime,
    resourceState:
      (CacheClusterStatus &&
        ResourceStateMapper.ELASTIC_CACHE.AWS[
          CacheClusterStatus.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId:
      PreferredAvailabilityZone && PreferredAvailabilityZone?.slice(0, -1),
  }
}
