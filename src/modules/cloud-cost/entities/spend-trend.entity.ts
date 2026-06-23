import { Field, Float, ObjectType } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'

@ObjectType()
export class SpendOverTime {
  @Field(() => Date)
  date: Date

  @Field(() => Float)
  value: number
}

@ObjectType()
export class SpendTrendEntity {
  @Field(() => [SpendOverTime], { nullable: true })
  @IsOptional()
  spendOvertime?: SpendOverTime[]
}
