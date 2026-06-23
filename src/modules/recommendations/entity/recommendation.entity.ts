import { Recommendation } from '@generated/prisma-nestjs-graphql/recommendation/recommendation.model'
import { JobInfo } from '@generated/prisma-nestjs-graphql/job-info/job-info.model'
import { Field, ObjectType, Float, Int, OmitType } from '@nestjs/graphql'
import { IntegrationOutput } from '@common/dtos/integration.output'
import { RecommendationTypeOutput } from '../dto/recommendation-type.output'
import { RecommendationSource } from '@common/enums/recommendation-source.enum'

@ObjectType()
export class RecommendationEntity extends OmitType(Recommendation, [
  'jobInfoId',
  'jobInfo',
] as const) {
  @Field(() => Int, { nullable: true })
  jobInfoId?: number | null

  @Field(() => JobInfo, { nullable: true })
  jobInfo?: JobInfo | null

  @Field(() => RecommendationSource, { nullable: true })
  source?: RecommendationSource

  @Field(() => RecommendationTypeOutput, { nullable: true })
  resourceType?: RecommendationTypeOutput

  @Field(() => RecommendationTypeOutput, { nullable: true })
  resourceSubtype?: RecommendationTypeOutput

  @Field(() => IntegrationOutput, { nullable: true })
  integration?: IntegrationOutput

  @Field(() => String, { nullable: true })
  categoryResource?: string

  @Field(() => Float, { nullable: true })
  monthSpend?: number

  @Field(() => Float, { nullable: true })
  confidence?: number | null

  @Field(() => Float, { nullable: true })
  yearPotentialSaving?: number

  @Field(() => Float, { nullable: true })
  yearForecast?: number

  @Field(() => String, { nullable: true })
  cloudId?: string | null
}
