import { ScopeTypeEnum } from '../../../common/enums/scope-type.enum'
import { FilterConditionOperatorDto } from './filter-condition-operator.dto'
import { FilterConditionType } from '../../../common/types/filter-condition.d'
import { Field, InputType, Int } from '@nestjs/graphql'
import { DateRange } from '../../../common/entities/date-range.entity'
import { GraphQLJSON } from 'graphql-type-json'
import { LineItemFilter } from '../../cost-and-usage/dto/find-many-line-item-input'

@InputType()
export class CustomDataFilterInput {
  @Field(() => ScopeTypeEnum, { nullable: false })
  filterType: ScopeTypeEnum

  @Field(() => [String], { nullable: true })
  filterTypeIds?: string[]

  @Field(() => [FilterConditionOperatorDto], { nullable: true })
  precondition?: FilterConditionType[]

  //add isPerspective field for specific perspective case
  @Field(() => Boolean, { nullable: true })
  isUsedForPerspective?: boolean

  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => GraphQLJSON, { nullable: true })
  period?: DateRange

  @Field(() => Int, { nullable: true })
  perspectiveId?: number

  @Field(() => LineItemFilter, { nullable: true })
  filter?: LineItemFilter
}
