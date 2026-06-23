import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccDatabaseMysqlDbInstanceInterface } from '@common/interfaces/tencent/tcc-mysqldb-instance.interface'

export default function TccDatabaseMySqlDbTransform(
  dbInstance: TccDatabaseMysqlDbInstanceInterface,
): ResourceDataInterface {
  const { InstanceId, InstanceName, Zone, Region, Status, CreateTime } =
    dbInstance

  return {
    cloudId: InstanceId,
    name: InstanceName,
    variant: dbInstance,
    zoneId: Zone,
    regionId: Region,
    resourceState: ResourceStateMapper.MYSQLDB.TCC[Status.toString()],
    resourceCreatedTime: new Date(CreateTime),
  }
}
