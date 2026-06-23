import { Field, InputType, Int } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { IsInt, IsOptional, IsPositive } from 'class-validator'

@InputType()
export class AssetCostCardViewByServiceInput {
  @IsOptional()
  @Field(() => Int, { nullable: true })
  integrationId?: number

  @IsOptional()
  @Field(() => [Int], { nullable: true })
  integrationIds?: number[]

  @Field(() => [CostAnalyticCategoryEnum], { defaultValue: [] })
  categories: CostAnalyticCategoryEnum[]

  @Field(() => DateRange)
  period: DateRange

  @IsOptional()
  @Field(() => Int, { nullable: true })
  perspectiveId?: number

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  isCommonService?: boolean

  @IsPositive()
  @Field(() => Int, { defaultValue: 10 })
  take: number

  @IsInt()
  @Field(() => Int, { defaultValue: 0 })
  skip: number
}
