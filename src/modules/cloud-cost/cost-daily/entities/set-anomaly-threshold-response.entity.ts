import { ObjectType, Field, Int, Float } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
export class AnomalyThresholdSettings {
  @Field(() => Float, { nullable: true })
  thresholdUsd?: number | null

  @Field(() => Float, { nullable: true })
  thresholdPercentage?: number | null

  @Field(() => String)
  logic!: string
}

@ObjectType()
export class SetAnomalyThresholdResponse {
  @Field()
  success!: boolean

  @Field(() => String)
  message!: string

  @Field(() => Int)
  orgId!: number

  @Field(() => AnomalyThresholdSettings)
  thresholds!: AnomalyThresholdSettings

  @Field(() => GraphQLJSON, { nullable: true })
  recompute?: any

  @Field(() => GraphQLJSON, { nullable: true })
  enrichment?: any

  @Field(() => String, { nullable: true })
  error?: string
}