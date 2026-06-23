import { ArgsType, Field, Int } from '@nestjs/graphql'
import { BaseProductListDto } from './base-product-list.dto'
import { IsInt, IsOptional } from 'class-validator'

@ArgsType()
export class ProductsSpendByProviderDto extends BaseProductListDto {
  @IsInt()
  @IsOptional()
  @Field(() => Int, { nullable: true })
  parentDrilldownId?: number

  @IsInt()
  @IsOptional()
  @Field(() => Int, { nullable: true })
  hierarchyId?: number
}
