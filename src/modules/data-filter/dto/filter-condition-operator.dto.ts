import { GraphQLJSON } from 'graphql-type-json'
import { ScopeTypeEnum } from '../../../common/enums/scope-type.enum'
import { Field, InputType } from '@nestjs/graphql'
import { ScopeOperatorEnum } from '../../../common/enums/scope-operator.enum'

@InputType()
export class FilterConditionOperatorDto {
  @Field(() => ScopeTypeEnum, { nullable: false })
  type: ScopeTypeEnum

  @Field(() => ScopeOperatorEnum, { nullable: false })
  operator: ScopeOperatorEnum

  @Field(() => [GraphQLJSON], { nullable: false })
  values: any[]
}
