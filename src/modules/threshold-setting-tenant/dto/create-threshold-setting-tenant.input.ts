import { Field, InputType } from '@nestjs/graphql'
import {
  IsNotEmpty,
  IsArray,
  IsEnum,
  ValidateNested,
  IsOptional,
} from 'class-validator'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdSettingTenantComponentDto } from './threshold-setting-tenant-component.dto'

@InputType()
export class CreateThresholdSettingTenantInput {
  @Field(() => [ThresholdSettingTenantComponentDto], {
    nullable: false,
  })
  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  components!: ThresholdSettingTenantComponentDto[]

  @Field(() => ThresholdType, { nullable: false })
  @IsNotEmpty()
  @IsEnum(ThresholdType)
  type!: keyof typeof ThresholdType

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsOptional()
  tags?: string[]
}
