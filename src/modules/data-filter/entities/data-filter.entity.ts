import { Field, ObjectType } from '@nestjs/graphql'
import { GraphQLScalarType } from 'graphql'
import GraphQLJSON from 'graphql-type-json'

const FilterValue = new GraphQLScalarType({
  name: 'value',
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
export class DataFilter {
  @Field(() => String, { nullable: false })
  label: string

  @Field(() => FilterValue, { nullable: false })
  value: number | string | string[] | number[]

  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => GraphQLJSON, { nullable: true })
  variant?: Record<string, unknown> // Additional data to handle on frontend
}
