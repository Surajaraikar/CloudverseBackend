import { Field, Float, ObjectType } from '@nestjs/graphql'
import { GraphQLScalarType } from 'graphql'

const FilterValue = new GraphQLScalarType({
  name: 'key',
  description: 'Number or String',
  serialize(value) {
    return value
  },
  parseValue(value) {
    return value
  },
  parseLiteral(ast) {
    return ast.kind
  },
})

@ObjectType()
export class CostSumModel {
  @Field(() => Float, { nullable: false })
  amountInUsd!: number

  @Field(() => Float, { nullable: true, defaultValue: 0 })
  forecastInUsd?: number

  @Field(() => FilterValue, { nullable: false })
  key: string | number

  @Field(() => FilterValue, { nullable: false })
  assets?: string | number
}
