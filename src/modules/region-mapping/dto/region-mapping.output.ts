import { Field, InputType } from '@nestjs/graphql'
import { GraphQLJSONObject } from 'graphql-type-json'

@InputType()
export class RegionMappingOutput {
  @Field(() => String)
  region: string

  @Field(() => String)
  regionId: string

  @Field(() => String)
  city: string

  @Field(() => String)
  country: string

  @Field(() => String)
  provider: string

  @Field(() => String)
  status: string

  @Field(() => GraphQLJSONObject)
  instance?: object
}
