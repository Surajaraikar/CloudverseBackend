import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'

@ObjectType()
export class SkuProviderRecommendation {
  @Field(() => Int)
  id: number

  @Field(() => String)
  cloudId: string

  @Field(() => String)
  instanceType: string

  @Field(() => String)
  resourceId: string

  @Field(() => String)
  resourceName: string

  @Field(() => CloudProvider)
  currentProvider: CloudProvider

  @Field(() => Float)
  currentPrice: number

  @Field(() => CloudProvider)
  recommendedProvider: CloudProvider

  @Field(() => String)
  recommendedInstance: string

  @Field(() => Float)
  recommendedPrice: number

  @Field(() => Float)
  savings: number

  @Field(() => Float)
  savingsPercentage: number

  @Field(() => String)
  serviceType: string

  @Field(() => Int)
  orgId: number

  @Field(() => Int)
  integrationId: number

  @Field(() => Date, { nullable: true })
  createdAt?: Date

  @Field(() => Date, { nullable: true })
  updatedAt?: Date
}

@ObjectType()
export class PaginatedSkuProviderRecommendation extends PaginatedAbstraction(
  SkuProviderRecommendation,
) {}
