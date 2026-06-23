import {
  ArgsType,
  Field,
  InputType,
  Int,
  registerEnumType,
} from '@nestjs/graphql'
import { GraphQLJSON } from 'graphql-type-json'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export enum ChargebackPoolType {
  COST = 'COST',
  CREDIT = 'CREDIT',
}

export enum ChargebackPoolCategory {
  DIRECT = 'DIRECT',
  SHARED = 'SHARED',
  SYSTEM = 'SYSTEM',
}

export enum ChargebackConditionField {
  PROVIDER = 'PROVIDER',
  AVAILABILITY_ZONE = 'AVAILABILITY_ZONE',
  ZONE = 'ZONE',
  COST_CENTRE = 'COST_CENTRE',
  COST_CENTER = 'COST_CENTER',
  REGION = 'REGION',
  SERVICE = 'SERVICE',
  ACCOUNT_NAME = 'ACCOUNT_NAME',
  RESOURCE_GROUP = 'RESOURCE_GROUP',
  BILLING_ACCOUNT = 'BILLING_ACCOUNT',
  CHARGE_TYPE = 'CHARGE_TYPE',
  SERVICE_CATEGORY = 'SERVICE_CATEGORY',
  TAGS = 'TAGS',
  ACCOUNT_CLOUD_ID = 'ACCOUNT_CLOUD_ID',
  RESOURCE_ID = 'RESOURCE_ID',
}

registerEnumType(ChargebackPoolType, { name: 'ChargebackPoolType' })
registerEnumType(ChargebackPoolCategory, { name: 'ChargebackPoolCategory' })
registerEnumType(ChargebackConditionField, {
  name: 'ChargebackConditionField',
})

@InputType()
export class CreateChargebackPoolInput {
  @Field(() => String)
  @IsString()
  name: string

  @Field(() => ChargebackPoolType)
  type: ChargebackPoolType

  @Field(() => ChargebackPoolCategory)
  category: ChargebackPoolCategory

  @Field(() => GraphQLJSON)
  conditions: Record<string, unknown>

  @Field(() => Boolean, { nullable: true, defaultValue: true })
  @IsOptional()
  isActive?: boolean
}

@InputType()
export class UpdateChargebackPoolInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  name?: string

  @Field(() => ChargebackPoolType, { nullable: true })
  @IsOptional()
  type?: ChargebackPoolType

  @Field(() => ChargebackPoolCategory, { nullable: true })
  @IsOptional()
  category?: ChargebackPoolCategory

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  conditions?: Record<string, unknown>

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  isActive?: boolean
}

@InputType()
export class PreviewChargebackPoolInput {
  @Field(() => ChargebackPoolType)
  type: ChargebackPoolType

  @Field(() => ChargebackPoolCategory)
  category: ChargebackPoolCategory

  @Field(() => GraphQLJSON)
  conditions: Record<string, unknown>

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  year?: number

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  provider?: string
}

@ArgsType()
export class ChargebackPoolListArg {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  year?: number

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  provider?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string

  @Field(() => ChargebackPoolType, { nullable: true })
  @IsOptional()
  type?: ChargebackPoolType

  @Field(() => Int, { nullable: true, defaultValue: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number

  @Field(() => Int, { nullable: true, defaultValue: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number
}

@ArgsType()
export class ChargebackConditionValuesArg {
  @Field(() => ChargebackConditionField)
  field: ChargebackConditionField

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  year?: number

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  provider?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string

  @Field(() => Int, { nullable: true, defaultValue: 50 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(200)
  limit?: number

  @Field(() => Int, { nullable: true, defaultValue: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  offset?: number
}
