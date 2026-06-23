import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { AssetForProductEntity } from './asset-for-product.entity'

@ObjectType()
export class PaginatedAssetForProduct extends PaginatedAbstraction(
  AssetForProductEntity,
) {}
