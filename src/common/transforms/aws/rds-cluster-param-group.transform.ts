import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsDBClusterParamGroupTransform(
  dbClusterParamGroup: any,
): ResourceDataInterface {
  const {
    DBClusterParameterGroupName,
    DBClusterParameterGroupArn,
    ClusterCreateTime,
    regionId,
  } = dbClusterParamGroup
  return {
    cloudId: DBClusterParameterGroupArn,
    name: DBClusterParameterGroupName,
    variant: dbClusterParamGroup,
    resourceCreatedTime: ClusterCreateTime,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: regionId,
  }
}
