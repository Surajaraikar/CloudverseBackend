import { GraphQLJSONObject } from 'graphql-type-json'
import { Field, Int, ObjectType, Float } from '@nestjs/graphql'

@ObjectType()
export class InstanceRegionMappingOutput {
  @Field(() => String)
  region: string

  @Field(() => Float)
  cost: number

  @Field(() => [GraphQLJSONObject])
  instances: object[]

  @Field(() => Int)
  instanceCount: number
}
