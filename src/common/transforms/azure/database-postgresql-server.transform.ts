import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureDatabasePostgreSQLServerTransform(
  server: any,
): ResourceDataInterface {
  const { id, name, location, userVisibleState } = server

  return {
    cloudId: id as string,
    variant: server,
    name: name,
    regionId: location?.replace(/\s/g, '')?.toLocaleLowerCase(),
    resourceState:
      ResourceStateMapper.RDS_INSTANCE.AZURE[
        userVisibleState?.toLocaleUpperCase() || server?.state
      ],
    zoneId: server?.availabilityZone,
  }
}
