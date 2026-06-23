import { Table } from '@azure/arm-storage'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureStorageTableTransform(
  table: Table & { location: string },
): ResourceDataInterface {
  const { id, name } = table
  return {
    cloudId: id,
    name: name,
    variant: table,
    regionId: table?.location,
  }
}
