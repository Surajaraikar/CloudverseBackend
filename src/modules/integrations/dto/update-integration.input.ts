import { Field, InputType } from '@nestjs/graphql'
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'

@InputType()
export class UpdateIntegrationInputDto {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  @MinLength(10)
  name?: string

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  variant?: object

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  credentials?: object
}
