import { Field, Float, ObjectType, Int } from '@nestjs/graphql'

@ObjectType()
export class PotentitalSavingCategoryResource {
  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => Float, { nullable: true })
  potentialSavings?: number

  @Field(() => Int, { nullable: true })
  count?: number
}
