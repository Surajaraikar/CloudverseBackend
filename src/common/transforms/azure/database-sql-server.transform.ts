import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureDBSQLDatabaseServerTransform(
  server: any,
): ResourceDataInterface {
  const { id, name, location } = server

  return {
    cloudId: id as string,
    variant: server,
    name: name,
    regionId: location,
    resourceState:
      ResourceStateMapper.SQL_DATABASE.AZURE[
        server?.properties?.state?.toLocaleUpperCase()
      ],
  }
}
