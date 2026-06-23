import { Unit } from '@common/enums/metric-unit.enum'
import { Field, Float, InputType, Int } from '@nestjs/graphql'
import { IsEnum, IsNotEmpty, IsNumber, Validate } from 'class-validator'
import { validateValueBasedOnUnit } from '../validations/validate-value-based-on-unit.validation'

@InputType()
export class ThresholdSettingTenantComponentDto {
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
  @Validate(validateValueBasedOnUnit)
  value!: number

  @Field(() => String, { nullable: false })
  @IsNotEmpty()
  @IsEnum(Unit)
  unit!: string
}
