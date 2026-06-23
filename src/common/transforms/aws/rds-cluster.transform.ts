import { DBCluster } from '@aws-sdk/client-rds'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsDBClusterTransform(
  dbCluster: DBCluster,
): ResourceDataInterface {
  const {
    DBClusterIdentifier,
    Status,
    AvailabilityZones,
    DbClusterResourceId,
    ClusterCreateTime,
  } = dbCluster
  const zone = AvailabilityZones.length > 0 && AvailabilityZones[0]
  return {
    cloudId: DbClusterResourceId,
    name: DBClusterIdentifier,
    variant: dbCluster,
    resourceCreatedTime: ClusterCreateTime,
    resourceState:
      (Status && ResourceStateMapper.RDS.AWS[Status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: zone,
    regionId: zone && zone?.slice(0, -1),
  }
}
