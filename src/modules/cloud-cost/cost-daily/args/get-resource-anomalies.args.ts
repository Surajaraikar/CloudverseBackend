import { Field, Int, InputType } from '@nestjs/graphql'
import { GraphQLISODateTime } from '@nestjs/graphql'

@InputType()
export class FindManyResourceAnomaliesInput {
  @Field(() => GraphQLISODateTime)
  date!: Date

  @Field(() => String, { nullable: true, description: 'Account identity (e.g., AWS account ID, Azure subscription ID, GCP project ID)' })
  identity?: string

  @Field(() => String)
  serviceName!: string

  @Field(() => String)
  provider!: string

  @Field(() => Int, { defaultValue: 10, description: 'Number of resources to return' })
  limit: number = 10

  @Field(() => Int, { defaultValue: 0, description: 'Offset for pagination' })
  offset: number = 0

  @Field(() => Int, { defaultValue: 1, description: 'Current page (derived from offset/limit if provided)' })
  currentPage: number = 1
} 
