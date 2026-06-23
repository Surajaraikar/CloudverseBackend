import { CustomOrderByType } from '@common/types/custom-order-by'
import { CustomOrderByDto } from '@common/dtos/custom-order-by.dto'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'
import { PaginationConstant } from '@common/constants/pagination.constant'
import { SortOrder } from '../../../@generated/prisma-nestjs-graphql/prisma/sort-order.enum'

@ArgsType()
export class FindManyCommonServiceMappingDto {
  @Field(() => Int, { nullable: true })
  commonServiceId?: number

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_TAKE,
  })
  take?: number

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_SKIP,
  })
  skip?: number

  @Field(() => CustomOrderByDto, {
    nullable: true,
    defaultValue: {
      accruedCost: SortOrder.desc,
    },
  })
  customOrderBy?: CustomOrderByType

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date
}
