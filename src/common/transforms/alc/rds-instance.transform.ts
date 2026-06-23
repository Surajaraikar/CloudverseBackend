import { DescribeDBInstanceAttributeResponseBodyItemsDBInstanceAttribute } from '@alicloud/rds20140815'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcRdsDBInstanceTransform(
  instanceDB: DescribeDBInstanceAttributeResponseBodyItemsDBInstanceAttribute,
): ResourceDataInterface {
  const {
    DBInstanceId,
    DBInstanceStatus,
    DBInstanceDescription,
    creationTime,
    regionId,
    zoneId,
  } = instanceDB
  return {
    cloudId: DBInstanceId,
    name: DBInstanceDescription || DBInstanceId,
    variant: instanceDB,
    regionId: regionId,
    zoneId: zoneId,
    resourceState:
      ResourceStateMapper.RDS_INSTANCE.ALC[
        DBInstanceStatus.toLocaleUpperCase()
      ],
    resourceCreatedTime: new Date(creationTime),
  }
}
