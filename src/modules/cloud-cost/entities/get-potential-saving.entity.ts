import { Field, ObjectType, Float, Int } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class GetPotentialSavingEntity {
  @Field(() => CloudProvider)
  provider: CloudProvider

  @Field(() => Float)
  totalSaving: number

  @Field(() => Int)
  recommendationCount: number

  @Field(() => Boolean)
  isSkuRecommendations: boolean
}
