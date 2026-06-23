import { ObjectType, Field, Int, Float } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class SkuAnalysis {}

@ObjectType()
export class SkuAnalysisOverview {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => Float, { nullable: false })
  potentialSavings: number

  @Field(() => Int, { nullable: false })
  instanceCount: number
}
