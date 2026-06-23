import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { PaginationConstant } from '@common/constants/pagination.constant'

@InputType()
export class AnomalyResourceOrderbyInput {
  @Field(() => SortOrder, { nullable: true })
  id?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  name?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  dailyCost?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  costDiff?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  costUnit?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  provider?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  account!: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  cloudId!: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  isDeleted!: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  resourceType!: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  resourceState!: keyof typeof SortOrder
}

@ArgsType()
export class FindManyTenantAnomalyCloudResourcesDto {
  @Field(() => Date, { nullable: true })
  date: Date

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

  @Field(() => AnomalyResourceOrderbyInput, {
    nullable: true,
    defaultValue: {},
  })
  orderBy?: AnomalyResourceOrderbyInput
}

@ArgsType()
export class FindManyPerspectiveAnomalyCloudResourcesDto extends FindManyTenantAnomalyCloudResourcesDto {
  @Field(() => Int)
  perspectiveId!: number
}
