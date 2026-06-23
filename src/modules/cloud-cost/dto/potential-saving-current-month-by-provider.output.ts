import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PotentialSavingCurrentMonthByProviderOutput {
  @Field(() => Float, { nullable: true })
  total?: number

  @Field(() => Float, { nullable: true })
  totalOfCustom?: number
}
