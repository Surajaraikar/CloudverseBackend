import { Field, InputType } from '@nestjs/graphql'
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'

@InputType()
export class UpsertTagManagementPolicyRuleInput {
  @Field(() => String)
  @IsString()
  tag: string

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  allowedValues?: string[]
}

@InputType()
export class UpsertTagManagementPolicyInput {
  @Field(() => String)
  @IsString()
  name: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  description?: string

  @Field(() => [UpsertTagManagementPolicyRuleInput])
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpsertTagManagementPolicyRuleInput)
  requiredTags: UpsertTagManagementPolicyRuleInput[]
}
