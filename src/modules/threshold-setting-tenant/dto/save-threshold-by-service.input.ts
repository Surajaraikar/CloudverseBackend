import { Field, Float, InputType, Int } from '@nestjs/graphql'
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsArray,
  IsOptional,
} from 'class-validator'

/**
 * Individual threshold setting to save
 */
@InputType()
export class ThresholdSettingInput {
  @Field(() => Int, { nullable: false })
  @IsNotEmpty()
  @IsNumber()
  thresholdCategoryId!: number

  @Field(() => Int, { nullable: false })
  @IsNotEmpty()
  @IsNumber()
  thresholdResourceId!: number

  @Field(() => Float, { nullable: false })
  @IsNotEmpty()
  @IsNumber()
  value!: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  unit?: string
}

/**
 * Input for saving threshold settings by service
 */
@InputType()
export class SaveThresholdByServiceInput {
  @Field(() => String, { nullable: false })
  @IsNotEmpty()
  @IsString()
  service!: string

  @Field(() => [ThresholdSettingInput], { nullable: false })
  @IsArray()
  @IsNotEmpty()
  settings!: ThresholdSettingInput[]

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  tags?: string[]
}

