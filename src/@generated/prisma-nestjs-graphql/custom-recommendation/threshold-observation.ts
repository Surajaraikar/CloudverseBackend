import { Field } from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'
import * as Validator from 'class-validator'
import { Int, Float } from '@nestjs/graphql'

@ObjectType()
export class ThresholdObservation {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => Float, { nullable: true })
  @Validator.IsNotEmpty()
  value?: number

  @Field(() => String, { nullable: false })
  @Validator.IsNotEmpty()
  @Validator.IsString()
  unit!: string

  @Field(() => Int, { nullable: true })
  @Validator.IsNotEmpty()
  thresholdResourceId?: number

  @Field(() => Int, { nullable: true })
  @Validator.IsNotEmpty()
  resourceDataId!: number

  // Timestamps for metric aggregating result, default is `today`
  @Field(() => Date, { nullable: false })
  @Validator.IsDate()
  datetime!: Date | string
}
