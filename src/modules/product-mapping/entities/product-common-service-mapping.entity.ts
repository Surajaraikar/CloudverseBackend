import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ProductCommonServiceMappingEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: true })
  name: string

  @Field(() => Float, { nullable: true })
  costAllocation: number

  @Field(() => Int, { nullable: true })
  numberOfServices: number

  @Field(() => Float, { nullable: true })
  compute: number

  @Field(() => Float, { nullable: true })
  storage: number

  @Field(() => Float, { nullable: true })
  network: number

  @Field(() => Float, { nullable: true })
  paas: number

  @Field(() => Float, { nullable: true })
  rest: number

  @Field(() => Float, { nullable: true })
  totalCost: number
}
