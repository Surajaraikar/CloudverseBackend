import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { ResourceDataModel } from './resource-data.entity'

@ObjectType()
export class PaginatedCloudResource extends PaginatedAbstraction(
  ResourceDataModel,
) {}
