import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { IsInt, IsOptional, IsPositive, IsString, Min } from 'class-validator'

@ObjectType()
export class ProductsSpendByProviderEntity {
  @IsString()
  @Field(() => String)
  provider: string

  @IsInt()
  @IsOptional()
  @IsPositive()
  @Field(() => Int, { nullable: true })
  drilldownId?: number

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  parentId?: number

  @Min(0)
  @Field(() => Float)
  cost: number

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  category?: string
}
