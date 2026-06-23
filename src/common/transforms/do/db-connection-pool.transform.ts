import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoDatabaseConnectionPoolInterface } from '../../interfaces/do'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function DoDatabaseConnectionPoolTransform(
  dbPool: DoDatabaseConnectionPoolInterface,
): ResourceDataInterface {
  const { id, name, region } = dbPool
  return {
    name: name || String(id),
    cloudId: id.toString(),
    variant: dbPool,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: region,
  }
}
