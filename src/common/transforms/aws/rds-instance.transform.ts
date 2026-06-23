import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { DBInstance } from '@aws-sdk/client-rds'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
export default function AwsRdsInstanceTransform(
  dbInstance: DBInstance,
): ResourceDataInterface {
  const {
    DBInstanceIdentifier,
    DBInstanceStatus,
    AvailabilityZone,
    InstanceCreateTime,
  } = dbInstance
  return {
    cloudId: DBInstanceIdentifier,
    name: DBInstanceIdentifier,
    variant: dbInstance,
    resourceCreatedTime: InstanceCreateTime,
    resourceState:
      (DBInstanceStatus &&
        ResourceStateMapper.RDS_INSTANCE.AWS[
          DBInstanceStatus.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZone,
    regionId: AvailabilityZone?.slice(0, -1),
  }
}
