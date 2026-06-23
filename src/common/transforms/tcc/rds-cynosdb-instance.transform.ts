import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccRdsCynosDbInstanceInterface } from '@common/interfaces/tencent/tcc-rds-cynosdb-instance.interface'

export default function TccRdsCynosDbInstanceTransform(
  dbInstance: TccRdsCynosDbInstanceInterface,
): ResourceDataInterface {
  const { InstanceId, InstanceName, CreateTime, Status, Zone, Region } =
    dbInstance

  return {
    cloudId: InstanceId,
    name: InstanceName,
    variant: dbInstance,
    resourceCreatedTime: new Date(CreateTime),
    resourceState:
      ResourceStateMapper.RDS_CYNOSDB_INSTANCE.TCC[Status] ??
      ResourceDataState.UNKNOWN,
    zoneId: Zone,
    regionId: Region,
  }
}
