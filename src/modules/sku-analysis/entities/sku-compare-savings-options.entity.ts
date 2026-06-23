import { ObjectType, Field, Float } from '@nestjs/graphql'

@ObjectType()
export class SkuCompareSavingsOptions {
  @Field(() => [SavingsOption])
  options: SavingsOption[]
}

@ObjectType()
class SavingsOption {
  @Field(() => String)
  label: string

  @Field(() => String)
  type: string

  @Field(() => Float)
  price: number

  @Field(() => Float)
  discount: number
}
