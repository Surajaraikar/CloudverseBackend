import { Field, ObjectType, Float, Int } from '@nestjs/graphql'

@ObjectType()
export class CommonServicesPerspectiveCardEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => Float, { nullable: true })
  spend: number

  @Field(() => Float, { nullable: true })
  potentialSaving: number

  @Field(() => String, { nullable: false })
  currencyUnit: string
}
