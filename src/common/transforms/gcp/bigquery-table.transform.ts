import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function GcpBigQueryTableTransform(
  table: any,
): ResourceDataInterface {
  const { id, tableReference } = table
  return {
    cloudId: id,
    name: tableReference?.tableId,
    variant: table,
  }
}
