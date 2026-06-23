import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccRdsDbClusterInterface } from '@common/interfaces/tencent/tcc-rds-cluster.interface'

export default function TccRdsDbClusterTransform(
  dbCluster: TccRdsDbClusterInterface,
): ResourceDataInterface {
  const { ClusterId, ClusterName, CreateTime, Status, Zone, Region } = dbCluster
  return {
    cloudId: ClusterId,
    name: ClusterName,
    variant: dbCluster,
    resourceCreatedTime: new Date(CreateTime),
    resourceState: Status
      ? ResourceStateMapper.RDS.TCC[Status.toLocaleUpperCase()]
      : ResourceDataState.UNKNOWN,
    zoneId: Zone,
    regionId: Region,
  }
}
