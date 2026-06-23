import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class TotalCostModel {
  @Field(() => Float)
  value: number

  @Field(() => String)
  currency: string

  @Field(() => Float, { nullable: true })
  forecast?: number
}
