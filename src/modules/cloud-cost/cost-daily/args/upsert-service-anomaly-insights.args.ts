import { Field, InputType, Int } from '@nestjs/graphql'
import { IsDate, IsNumber, IsString, IsNotEmpty, IsObject } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'

@InputType()
export class UpsertServiceAnomalyInsightsInput {
  @Field(() => Int)
  @IsNumber()
  integrationId!: number

  @Field(() => String)
  @IsString()
  @IsNotEmpty()
  serviceName!: string

  @Field(() => Date)
  @IsDate()
  date!: Date

  @Field(() => GraphQLJSON)
  @IsObject()
  insights!: Record<string, any>

  @Field(() => GraphQLJSON, { nullable: true })
  summary?: Record<string, any>
} 