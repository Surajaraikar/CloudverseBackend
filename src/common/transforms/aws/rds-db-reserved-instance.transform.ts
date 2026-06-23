import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
export default function AwsRdsDBReservedInstanceTransform(
  dBReservedInstance: any,
): ResourceDataInterface {
  const {
    ReservedDBInstanceId,
    ReservedDBInstanceArn,
    StartTime,
    State,
    regionId,
  } = dBReservedInstance
  return {
    cloudId: ReservedDBInstanceArn,
    name: ReservedDBInstanceId,
    variant: dBReservedInstance,
    resourceCreatedTime: new Date(StartTime),
    resourceState:
      (State &&
        ResourceStateMapper.RDS_DB_RESERVED_INSTANCE.AWS[
          State.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: regionId,
  }
}
