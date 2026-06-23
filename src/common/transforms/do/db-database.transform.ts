import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoDatabaseInterface } from '../../interfaces/do'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function DoDatabaseClusterTransform(
  database: DoDatabaseInterface,
): ResourceDataInterface {
  const { id, name, region } = database
  return {
    name: name,
    cloudId: id,
    variant: database,
    resourceState: ResourceDataState.UNKNOWN,
    regionId: region,
  }
}
