import { Field } from '@nestjs/graphql'
import { InputType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import * as Validator from 'class-validator'
import { StatisticalTypeEnum } from '../prisma/statistical-type.enum'
import { CloudProvider } from '../prisma/cloud-provider.enum'
import { Float } from '@nestjs/graphql'

@InputType()
export class StatisticDailyCreateManyInput {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(() => Date, { nullable: false })
  @Validator.IsNotEmpty()
  date!: Date | string

  @Field(() => StatisticalTypeEnum, { nullable: false })
  @Validator.IsNotEmpty()
  @Validator.IsEnum(StatisticalTypeEnum)
  type!: keyof typeof StatisticalTypeEnum

  @Field(() => CloudProvider, { nullable: false })
  @Validator.IsNotEmpty()
  @Validator.IsEnum(CloudProvider)
  provider!: keyof typeof CloudProvider

  @Field(() => Float, { nullable: false })
  @Validator.IsNumber()
  @Validator.IsNotEmpty()
  value!: number

  @Field(() => String, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsString()
  unit?: string

  @Field(() => Int, { nullable: true })
  @Validator.IsNotEmpty()
  @Validator.IsNumber()
  jobInfoId?: number

  @Field(() => Int, { nullable: true })
  @Validator.IsNotEmpty()
  @Validator.IsNumber()
  integrationId?: number

  @Field(() => String, { nullable: true })
  @Validator.IsOptional()
  resourceDrilldownType?: string

  @Field(() => Boolean, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsBoolean()
  isDeleted?: boolean

  @Field(() => Date, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsDate()
  createdAt?: Date | string

  @Field(() => Date, { nullable: true })
  @Validator.IsOptional()
  @Validator.IsDate()
  updatedAt?: Date | string
}
