import { Field, ObjectType, Int } from '@nestjs/graphql'
import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { IsOptional } from 'class-validator'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export class AssetSummaryByIntegrationType {
  name: string
  count: number
  category: CostAnalyticCategoryEnum
  subCategory: ResourceTypeEnum
}

@ObjectType()
export class AssetSummaryByIntegration {
  @Field(() => String)
  name: string

  @IsOptional()
  @Field(() => Int, { nullable: true })
  count?: number

  @IsOptional()
  @Field(() => CostAnalyticCategoryEnum, { nullable: true })
  category: CostAnalyticCategoryEnum

  @IsOptional()
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @IsOptional()
  @Field(() => String, { nullable: true })
  definition?: string
}
