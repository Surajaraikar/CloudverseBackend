import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class InstanceCountryOutput {
  @Field(() => String)
  countryCode: string

  @Field(() => String)
  countryName: string

  @Field(() => Int)
  instanceCount: number
}
