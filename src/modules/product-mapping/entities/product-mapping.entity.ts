import { Field, Float, ObjectType } from '@nestjs/graphql'
import { PaginatedProductCommonServiceMapping } from './paginated-product-common-service-mapping.entity'
import { IsOptional } from 'class-validator'
import { CostProductCommonServiceEntity } from './cost-product-common-service.entity'

@ObjectType()
export class ProductMappingEntity {
  @Field(() => Float, {
    nullable: true,
    description: 'Accrued cost of the resource',
  })
  @IsOptional()
  accruedCost?: number

  @Field(() => PaginatedProductCommonServiceMapping, {
    nullable: true,
  })
  @IsOptional()
  productCommonServiceMapping?: PaginatedProductCommonServiceMapping

  @Field(() => CostProductCommonServiceEntity, {
    nullable: true,
  })
  @IsOptional()
  costCommonServiceByProductId?: CostProductCommonServiceEntity
}
