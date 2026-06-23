import { CustomOrderByType } from '../../../common/types/custom-order-by'
import { CustomOrderByDto } from '../../../common/dtos/custom-order-by.dto'
import { IsOptional, ValidateNested } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { PerspectiveType } from '@prisma/client'

@ArgsType()
export class FindManyProductMappingDto {
  @Field(() => Int, { nullable: true })
  productId?: number

  @Field(() => PerspectiveType, {
    nullable: true,
    defaultValue: PerspectiveType.PRODUCT,
  })
  perspectiveType?: PerspectiveType

  @Field(() => Int, { nullable: true })
  take?: number

  @Field(() => Int, { nullable: true })
  skip?: number

  @IsOptional()
  @ValidateNested()
  @Type(() => CustomOrderByDto)
  @Field(() => CustomOrderByDto, { nullable: true })
  customOrderBy?: CustomOrderByType

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}
