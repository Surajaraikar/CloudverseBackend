import { Field, InputType, Int } from '@nestjs/graphql'
import { DescribePVInput } from './describe-pv.dto'
import { PaginationConstant } from '@common/constants/pagination.constant'
import { IsIn } from 'class-validator'
@InputType()
export class CustomOrderBy {
  @Field(() => String)
  field: string

  @Field(() => String)
  @IsIn(['ASC', 'DESC', 'asc', 'desc'], {
    message: 'Order must be one of: ASC, DESC, asc, desc',
  })
  order: string
}

@InputType()
export class DescribePVFilterInput extends DescribePVInput {
  @Field(() => [String], {
    nullable: true,
    defaultValue: null,
  })
  status?: string

  @Field(() => [CustomOrderBy], {
    nullable: true,
    defaultValue: null,
  })
  customOrderBy?: CustomOrderBy[]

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
}
