import { sqladmin_v1beta4 } from 'googleapis'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

import Schema$DatabaseInstance = sqladmin_v1beta4.Schema$DatabaseInstance

export default function GcpSQLDatabaseTransform(
  database: Schema$DatabaseInstance,
): ResourceDataInterface {
  const { etag, name } = database
  return {
    cloudId: etag,
    name: name,
    variant: database,
  }
}
