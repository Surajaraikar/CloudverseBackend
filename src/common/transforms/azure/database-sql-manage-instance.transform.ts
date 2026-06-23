import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureDBSQLManagedInstanceTransform(
  sqlManageInstance: any,
): ResourceDataInterface {
  const { id, name, location } = sqlManageInstance

  return {
    cloudId: id as string,
    variant: sqlManageInstance,
    name: name,
    regionId: location,
    resourceState:
      ResourceStateMapper.SQL_MANAGED_INSTANCE.AZURE[
        sqlManageInstance?.properties?.provisioningState?.toLocaleUpperCase()
      ],
  }
}
