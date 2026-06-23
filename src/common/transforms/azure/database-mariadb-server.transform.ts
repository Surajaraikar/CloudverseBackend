import { Server } from '@azure/arm-mariadb'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureDatabaseMariaDBServerTransform(
  server: Server,
): ResourceDataInterface {
  const { id, name, location, userVisibleState } = server

  return {
    cloudId: id as string,
    variant: server,
    name: name,
    regionId: location,
    resourceState:
      ResourceStateMapper.RDS_INSTANCE.AZURE[
        userVisibleState.toLocaleUpperCase()
      ],
  }
}
