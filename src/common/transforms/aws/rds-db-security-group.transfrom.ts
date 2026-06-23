import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { DBSecurityGroup } from '@aws-sdk/client-rds'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsDBSecurityGroupTransform(
  dbSecurityGroup: DBSecurityGroup,
): ResourceDataInterface {
  const { DBSecurityGroupName, DBSecurityGroupArn } = dbSecurityGroup
  return {
    cloudId: DBSecurityGroupArn,
    name: DBSecurityGroupName,
    variant: dbSecurityGroup,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: (dbSecurityGroup as any)?.regionId,
  }
}
