import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { CustomProductMappingEntity } from './custom-product-mapping.entity'

@ObjectType()
export class PaginatedProductMapping extends PaginatedAbstraction(
  CustomProductMappingEntity,
) {}
