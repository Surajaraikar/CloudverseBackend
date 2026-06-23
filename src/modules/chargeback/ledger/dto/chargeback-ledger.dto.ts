import { ArgsType, Field, InputType, Int, registerEnumType } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'

export enum ChargebackLedgerGroupBy {
  COST_CENTER = 'COST_CENTER',
  SERVICE = 'SERVICE',
  ACCOUNT_NAME = 'ACCOUNT_NAME',
  REGION = 'REGION',
}

registerEnumType(ChargebackLedgerGroupBy, { name: 'ChargebackLedgerGroupBy' })

export enum ChargebackLedgerFilterField {
  ENVIRONMENT = 'ENVIRONMENT',
  SERVICE = 'SERVICE',
  COST_CENTER = 'COST_CENTER',
  AVAILABILITY_ZONE = 'AVAILABILITY_ZONE',
  PROVIDER = 'PROVIDER',
  ACCOUNT_NAME = 'ACCOUNT_NAME',
  REGION = 'REGION',
  BILLING_ACCOUNT = 'BILLING_ACCOUNT',
  RESOURCE_GROUP = 'RESOURCE_GROUP',
}

registerEnumType(ChargebackLedgerFilterField, {
  name: 'ChargebackLedgerFilterField',
})

@InputType()
export class ChargebackLedgerFilterInput {
  @Field(() => ChargebackLedgerFilterField)
  @IsEnum(ChargebackLedgerFilterField)
  field: ChargebackLedgerFilterField

  @Field(() => [String])
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  values: string[]
}

@ArgsType()
export class ChargebackLedgerArg {
  @Field(() => String)
  @IsString()
  from: string

  @Field(() => String)
  @IsString()
  to: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  provider?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string

  @Field(() => ChargebackLedgerGroupBy, {
    nullable: true,
    defaultValue: ChargebackLedgerGroupBy.COST_CENTER,
  })
  @IsOptional()
  groupBy?: ChargebackLedgerGroupBy

  @Field(() => [ChargebackLedgerFilterInput], { nullable: true })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChargebackLedgerFilterInput)
  filters?: ChargebackLedgerFilterInput[]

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

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(0)
  offset?: number
}

@ArgsType()
export class ChargebackLedgerChildrenArg {
  @Field(() => String)
  @IsString()
  from: string

  @Field(() => String)
  @IsString()
  to: string

  @Field(() => String)
  @IsString()
  parentRecipient: string

  @Field(() => ChargebackLedgerGroupBy, {
    nullable: true,
    defaultValue: ChargebackLedgerGroupBy.COST_CENTER,
  })
  @IsOptional()
  parentGroupBy?: ChargebackLedgerGroupBy

  @Field(() => ChargebackLedgerGroupBy, {
    nullable: true,
    defaultValue: ChargebackLedgerGroupBy.SERVICE,
  })
  @IsOptional()
  childGroupBy?: ChargebackLedgerGroupBy

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  provider?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string

  @Field(() => [ChargebackLedgerFilterInput], { nullable: true })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChargebackLedgerFilterInput)
  filters?: ChargebackLedgerFilterInput[]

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

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(0)
  offset?: number
}
