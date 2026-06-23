import { Field, ObjectType, Float } from '@nestjs/graphql'
import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { IsOptional } from 'class-validator'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export class CostSummaryByIntegrationType {
  category: CostAnalyticCategoryEnum
  currentCost: number
  prevCost: number
  name: string
  serviceName: string
  skuId?: string
  currencyUnit: string
  count?: number
  provider?: CloudProvider
}

@ObjectType()
export class CostSummaryByIntegration {
  @Field(() => String)
  category: string

  @Field(() => Float)
  currentCost: number

  @Field(() => Float)
  prevCost: number

  @Field(() => String)
  currencyUnit: string

  @IsOptional()
  @Field(() => String, { nullable: true })
  name?: string

  @IsOptional()
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  clickable?: boolean

  @IsOptional()
  @Field(() => String, { nullable: true })
  definition?: string
}
