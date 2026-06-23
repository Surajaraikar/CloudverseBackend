import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { ProductCommonServiceMappingEntity } from './product-common-service-mapping.entity'

@ObjectType()
export class PaginatedProductCommonServiceMapping extends PaginatedAbstraction(
  ProductCommonServiceMappingEntity,
) {}
