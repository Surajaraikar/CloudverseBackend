import { ArgsType, Field, Float, InputType, Int, registerEnumType } from '@nestjs/graphql'
import { GraphQLJSON } from 'graphql-type-json'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export enum ChargebackAllocationMethod {
  COST_SHARE = 'COST_SHARE',
  CUSTOM_SPLIT = 'CUSTOM_SPLIT',
}

registerEnumType(ChargebackAllocationMethod, {
  name: 'ChargebackAllocationMethod',
})

@InputType()
export class ChargebackRuleTargetRecipientInput {
  @Field(() => String)
  @IsString()
  recipient: string

  @Field(() => Float, { nullable: true })
  @IsOptional()
  weightPercentage?: number
}

@InputType()
export class CreateChargebackRuleInput {
  @Field(() => String)
  @IsString()
  name: string

  @Field(() => String)
  @IsString()
  sourcePoolId: string

  @Field(() => GraphQLJSON)
  conditions: Record<string, unknown>

  @Field(() => Int, { nullable: true, defaultValue: 100 })
  @IsOptional()
  @IsInt()
  priority?: number

  @Field(() => Boolean, { nullable: true, defaultValue: true })
  @IsOptional()
  isActive?: boolean

  @Field(() => ChargebackAllocationMethod, {
    nullable: true,
    defaultValue: ChargebackAllocationMethod.COST_SHARE,
  })
  @IsOptional()
  allocationMethod?: ChargebackAllocationMethod

  @Field(() => [ChargebackRuleTargetRecipientInput], { nullable: true })
  @IsOptional()
  targetRecipients?: ChargebackRuleTargetRecipientInput[]
}

@InputType()
export class UpdateChargebackRuleInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  name?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  sourcePoolId?: string

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  conditions?: Record<string, unknown>

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  priority?: number

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  isActive?: boolean

  @Field(() => ChargebackAllocationMethod, { nullable: true })
  @IsOptional()
  allocationMethod?: ChargebackAllocationMethod

  @Field(() => [ChargebackRuleTargetRecipientInput], { nullable: true })
  @IsOptional()
  targetRecipients?: ChargebackRuleTargetRecipientInput[]
}

@InputType()
export class PreviewChargebackAllocationRuleInput {
  @Field(() => String)
  @IsString()
  sourcePoolId: string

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
export class ChargebackRuleListArg {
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
  sourcePoolId?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  search?: string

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
export class ChargebackCoverageStatusArg {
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
