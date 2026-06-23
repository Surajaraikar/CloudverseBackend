import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoDatabaseClusterInterface } from '../../interfaces/do'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function DoDatabaseClusterTransform(
  dbCluster: DoDatabaseClusterInterface,
): ResourceDataInterface {
  const { id, name, status, region } = dbCluster
  return {
    name: name || String(id),
    cloudId: id.toString(),
    variant: dbCluster,
    resourceCreatedTime: new Date(
      dbCluster[ResourceFieldMapper[CloudProvider.DO].CREATED_AT],
    ),
    resourceState:
      (status &&
        ResourceStateMapper.DATABASE_CLUSTER.DO[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId: region,
  }
}
