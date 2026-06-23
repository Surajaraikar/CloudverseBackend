import { IsOptional, Max, ValidateNested } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { ProductCommonServiceOrderByDto } from '@modules/product-mapping/dto/product-common-service-order-by.dto'
import { PaginationConstant } from '@common/constants/pagination.constant'

@ArgsType()
export class FindManyProductCommonServiceMappingDto {
  @Field(() => Int, { nullable: true })
  productId?: number

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_TAKE,
  })
  @Max(1000)
  @IsOptional()
  take?: number

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_SKIP,
  })
  @IsOptional()
  skip?: number

  @IsOptional()
  @ValidateNested()
  @Type(() => ProductCommonServiceOrderByDto)
  @Field(() => ProductCommonServiceOrderByDto, { nullable: true })
  orderBy?: ProductCommonServiceOrderByDto

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}
