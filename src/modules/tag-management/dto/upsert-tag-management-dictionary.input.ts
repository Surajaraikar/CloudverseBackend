import { Field, InputType } from '@nestjs/graphql'
import { IsArray, IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator'

@InputType()
export class UpsertTagManagementDictionaryInput {
  @Field(() => String)
  @IsString()
  @MaxLength(128)
  canonicalTag: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(512)
  description?: string

  @Field(() => Boolean, { defaultValue: false })
  @IsBoolean()
  required: boolean

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  allowedValues?: string[]

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  owner?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  status?: string
}
