import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsDBParamGroupTransform(
  dbParamGroup: any,
): ResourceDataInterface {
  const { DBParameterGroupName, DBParameterGroupArn, CreateTime, regionId } =
    dbParamGroup
  return {
    cloudId: DBParameterGroupArn,
    name: DBParameterGroupName,
    variant: dbParamGroup,
    resourceCreatedTime: CreateTime,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: regionId,
  }
}
