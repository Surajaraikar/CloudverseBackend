import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { CloudProvider } from '@prisma/client'
import { ResourceTypeEnum } from 'src/common/enums/resource-types.enum'
import { ThresholdCategoryEnum } from 'src/common/enums/threshold-category.enum'
@ArgsType()
export class SyncCustomRecommendationDto {
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  orgIds?: number[]

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providers?: CloudProvider[]

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  integrationIds?: number[]

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  cloudIds?: number[]

  @Field(() => ResourceTypeEnum, { nullable: true })
  @IsOptional()
  resourceType?: ResourceTypeEnum

  @Field(() => [ThresholdCategoryEnum], { nullable: true })
  @IsOptional()
  thresholdCategories?: ThresholdCategoryEnum[]
}
