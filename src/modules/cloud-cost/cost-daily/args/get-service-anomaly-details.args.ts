import { Field, InputType, Int } from '@nestjs/graphql'
import { GraphQLISODateTime } from '@nestjs/graphql'

@InputType()
export class GetServiceAnomalyDetailsInput {
  @Field(() => GraphQLISODateTime)
  date!: Date

  @Field(() => String)
  serviceName!: string

  @Field(() => Int, { nullable: true, description: 'If provided, fetch account-level (integration) details for this service' })
  integrationId?: number | null

  @Field(() => String, { nullable: true, description: 'Account identity (e.g., AWS account ID, Azure subscription ID, GCP project ID)' })
  identity?: string | null

  @Field(() => Int, { defaultValue: 100, description: 'Max timeline events to return' })
  timelineLimit: number = 100

  @Field(() => Int, { defaultValue: 0, description: 'Timeline offset for pagination' })
  timelineOffset: number = 0
} 
