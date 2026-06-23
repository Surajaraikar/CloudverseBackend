import { sqladmin_v1beta4 } from 'googleapis'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

import GcpSqlUserInterface = sqladmin_v1beta4.Schema$User

export default function GcpSQLUserTransform(
  user: GcpSqlUserInterface,
): ResourceDataInterface {
  const { etag, name } = user
  return {
    cloudId: etag,
    name: name,
    variant: user,
  }
}
