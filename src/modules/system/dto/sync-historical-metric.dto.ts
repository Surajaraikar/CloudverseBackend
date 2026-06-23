import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsArray, IsEnum } from 'class-validator'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudProvider } from '@prisma/client'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'

@ArgsType()
export class SyncHistoricalMetricDto {
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  orgIds?: number[]

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providers?: CloudProvider[]

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  integrationIds?: number[]

  @Field(() => [ResourceTypeEnum], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsEnum(ResourceTypeEnum, { each: true })
  resourceMetricTypes?: ResourceTypeEnum[]

  @Field(() => RecommendationChartGranularityEnum, { nullable: true })
  @IsOptional()
  @IsEnum(RecommendationChartGranularityEnum)
  granularity?: RecommendationChartGranularityEnum

  @Field(() => String, { nullable: true })
  @IsOptional()
  startDate?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  endDate?: string
}
