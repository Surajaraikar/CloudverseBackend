import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { IsInt, Min } from 'class-validator'

@ObjectType()
export class ProductsSpendByPerspectiveEntity {
  @IsInt()
  @Field(() => Int)
  id: number

  @Min(0)
  @Field(() => Float)
  spend: number

  @Field(() => String, { nullable: true })
  name: string
}
