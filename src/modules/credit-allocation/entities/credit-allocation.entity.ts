import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CreditAllocationEntity {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  provider?: string

  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => String, { nullable: true })
  configType?: string

  @Field(() => Date, { nullable: true })
  date?: Date

  @Field(() => Float, { nullable: true })
  amountInUsd?: number
}
