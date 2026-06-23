import { FindManyResourceDataArgs } from '@generated/prisma-nestjs-graphql/resource-data/find-many-resource-data.args'
import { ArgsType, Field } from '@nestjs/graphql'
import { FilterDto } from '@common/dtos/filter.dto'
import { FilterType } from '@common/types/filter'
import { CustomOrderByType } from '@common/types/custom-order-by'
import { CustomOrderByDto } from '@common/dtos/custom-order-by.dto'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { ScopeFilterType } from '@common/types/scope-filter'

@ArgsType()
export class NewlyAddedAssetsDto extends FindManyResourceDataArgs {
  @Field(() => FilterDto, { nullable: true })
  filter?: FilterType

  @Field(() => [ScopeFilterDto], { nullable: true })
  scopeFilter?: ScopeFilterType[]

  @Field(() => CustomOrderByDto, { nullable: true })
  customOrderBy?: CustomOrderByType
}
