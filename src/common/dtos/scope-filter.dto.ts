import { Field, InputType, Int, ObjectType } from '@nestjs/graphql'
import { GraphQLJSON } from 'graphql-type-json'
import { ScopeOperatorEnum } from '../enums/scope-operator.enum'
import { ScopeTypeEnum } from '../enums/scope-type.enum'

@InputType('ScopeFilterDto')
@ObjectType('ScopeFilterData')
export class ScopeFilterDto {
  @Field(() => ScopeTypeEnum, { nullable: false })
  type: ScopeTypeEnum

  @Field(() => ScopeOperatorEnum, { nullable: false })
  operator: ScopeOperatorEnum

  @Field(() => GraphQLJSON, { nullable: false })
  values: string[] | number[]

  @Field(() => Int, { nullable: true })
  order?: number
}
