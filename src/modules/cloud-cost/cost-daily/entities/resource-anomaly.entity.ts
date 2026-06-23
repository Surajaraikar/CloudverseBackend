import { ObjectType, Field, Int, Float } from '@nestjs/graphql'

@ObjectType()
export class ResourceAnomalyEntity {
  @Field(() => Int, { nullable: true })
  integrationId?: number | null

  @Field(() => String, { nullable: true })
  integrationName?: string | null

  @Field(() => String, { nullable: true })
  identity?: string | null

  @Field(() => String, { nullable: true })
  identityName?: string | null

  @Field(() => String)
  resourceId!: string

  @Field(() => String, { nullable: true })
  resourceName?: string | null

  @Field(() => String, { nullable: true })
  resourceCategory?: string | null

  @Field(() => String, { nullable: true })
  region?: string | null

  @Field(() => String, { nullable: true })
  zone?: string | null

  @Field(() => String, { nullable: true })
  resourceGroup?: string | null

  @Field(() => String, { nullable: true })
  pricingModel?: string | null

  @Field(() => Float, { nullable: true })
  actualCostInUsd?: number | null

  @Field(() => Float, { nullable: true })
  averageInUsd?: number | null

  @Field(() => Float, { nullable: true })
  impactCost?: number | null

  @Field(() => Float, { nullable: true })
  impactPercent?: number | null

  @Field(() => String, { nullable: true })
  severity?: 'High' | 'Medium' | 'Low' | null

  @Field(() => Float, { nullable: true })
  usageQuantity?: number | null

  @Field(() => String, { nullable: true })
  usageUnit?: string | null

  @Field(() => Float, { nullable: true })
  averageUsage?: number | null

  @Field(() => Float, { nullable: true })
  usageImpact?: number | null

  @Field(() => Float, { nullable: true })
  usageImpactPercent?: number | null

  @Field(() => String, { nullable: true })
  usageType?: string | null

  @Field(() => String, { nullable: true })
  productFamily?: string | null

  @Field(() => String, { nullable: true })
  tags?: string | null

  @Field(() => String, { nullable: true })
  anomalyType?: 'Existing' | 'New' | null

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field(() => Date)
  date!: Date
} 
