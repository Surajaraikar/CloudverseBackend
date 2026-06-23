import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccDatabaseMariaDbInstanceInterface } from '@common/interfaces/tencent/tcc-mariadb-instance.interface'

export default function TccDatabaseMariaDbTransform(
  dbInstance: TccDatabaseMariaDbInstanceInterface,
): ResourceDataInterface {
  const { InstanceId, InstanceName, Zone, Region, Status } = dbInstance

  return {
    cloudId: InstanceId,
    variant: dbInstance,
    name: InstanceName,
    zoneId: Zone,
    regionId: Region,
    resourceState: ResourceStateMapper.MARIADB.TCC[Status.toString()],
    resourceCreatedTime: new Date(dbInstance.CreateTime),
  }
}
