import { GraphQLJSON } from 'graphql-type-json'
import { Field, InputType } from '@nestjs/graphql'
import { FilterTypeEnum } from '@common/enums/filter-types.enum'

@InputType()
export class PreConditionFilter {
  @Field(() => FilterTypeEnum, { nullable: false })
  filterType: FilterTypeEnum

  @Field(() => GraphQLJSON, { nullable: false })
  value: any
}
