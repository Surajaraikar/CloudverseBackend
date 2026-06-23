import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class RecommendationTypeOutput {
  @Field(() => String)
  name: string

  @Field(() => String)
  label: string
}
