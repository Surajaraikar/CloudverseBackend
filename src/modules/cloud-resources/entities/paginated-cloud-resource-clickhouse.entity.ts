import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { ResourceDataClickhouseModel } from './resource-data-clickhouse.entity'

@ObjectType()
export class PaginatedCloudResourceClickhouse extends PaginatedAbstraction(
  ResourceDataClickhouseModel,
) {}
