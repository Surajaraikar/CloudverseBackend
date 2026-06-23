import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AnnualPotentialSavingByProviderOutput {
  @Field(() => Float, { nullable: true })
  total?: number
}
