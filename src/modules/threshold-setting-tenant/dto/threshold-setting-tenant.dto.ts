import { Field, InputType, Int } from '@nestjs/graphql'
import { ThresholdSettingTenantComponentDto } from './threshold-setting-tenant-component.dto'
import { IsNotEmpty, IsNumber, IsBoolean } from 'class-validator'

@InputType()
export class ThresholdSettingTenantDto extends ThresholdSettingTenantComponentDto {
  @Field(() => Int, { nullable: false })
  @IsNotEmpty()
  @IsNumber()
  id!: number

  @Field(() => Int, { nullable: false })
  @IsNotEmpty()
  @IsNumber()
  orgId!: number

  @Field(() => Boolean, { nullable: false })
  @IsBoolean()
  status!: boolean

  @Field(() => Int, { nullable: true })
  @IsNotEmpty()
  updatedBy?: number

  @Field(() => Date, { nullable: true })
  createdAt?: Date | string

  @Field(() => Date, { nullable: true })
  updatedAt?: Date | string
}
