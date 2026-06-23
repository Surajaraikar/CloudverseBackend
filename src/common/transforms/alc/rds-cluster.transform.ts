import { DescribeDBClustersResponseBodyItemsDBCluster } from '@alicloud/polardb20170801'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcRdsDBClusterTransform(
  cluster: DescribeDBClustersResponseBodyItemsDBCluster,
): ResourceDataInterface {
  const {
    DBClusterId,
    DBClusterStatus,
    DBClusterDescription,
    createTime,
    regionId,
    zoneId,
  } = cluster

  return {
    cloudId: DBClusterId,
    name: DBClusterDescription || DBClusterId,
    variant: cluster,
    regionId: regionId,
    zoneId: zoneId,
    resourceState:
      ResourceStateMapper.RDS.ALC[DBClusterStatus.toLocaleUpperCase()],
    resourceCreatedTime: new Date(createTime),
  }
}
