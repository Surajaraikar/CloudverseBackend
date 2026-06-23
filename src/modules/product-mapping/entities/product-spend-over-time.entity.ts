import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class SpendByPeriodDto {
  @Field(() => Float, { nullable: true })
  value: number

  @Field(() => Float, { nullable: true })
  potentialSaving?: number

  @Field(() => String, { nullable: true })
  currencyUnit?: string

  @Field(() => Date, { nullable: false })
  date: Date
}

@ObjectType()
export class ProductSpendOverTimeEntity {
  @Field(() => Number, { nullable: true, description: 'Product ID' })
  id: number

  @Field(() => String, { nullable: true, description: 'Product Name' })
  name?: string

  @Field(() => [SpendByPeriodDto], { nullable: true })
  spendOverTime: SpendByPeriodDto[]
}
