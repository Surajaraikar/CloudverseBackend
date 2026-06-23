import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsDbDynamoDBTableTransform(
  tableDescription: any,
): ResourceDataInterface {
  const { CreationDateTime, TableName, TableStatus } = tableDescription
  return {
    cloudId: TableName,
    name: TableName,
    variant: tableDescription,
    resourceCreatedTime: CreationDateTime,
    resourceState:
      (TableStatus &&
        ResourceStateMapper.DB_DYNAMODB_TABLE.AWS[
          TableStatus.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: tableDescription?.regionId,
  }
}
