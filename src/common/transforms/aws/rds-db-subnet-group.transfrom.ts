import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { DBSubnetGroup } from '@aws-sdk/client-rds'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsDBSubnetGroupTransform(
  dbSubnetGroup: DBSubnetGroup,
): ResourceDataInterface {
  const { DBSubnetGroupName, SubnetGroupStatus } = dbSubnetGroup
  return {
    cloudId: DBSubnetGroupName,
    name:
      (dbSubnetGroup as any)?.TagList?.find((i) => i.Key === 'Name')?.Value ||
      DBSubnetGroupName,
    variant: dbSubnetGroup,
    resourceState:
      (SubnetGroupStatus &&
        ResourceStateMapper.RDS_DB_SUBNET_GROUP.AWS[
          SubnetGroupStatus.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: (dbSubnetGroup as any)?.regionId,
  }
}
