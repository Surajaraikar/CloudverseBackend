import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { Field, ObjectType, Float } from '@nestjs/graphql'

@ObjectType()
export class AssetCostOvertimeByIntegration {
  @Field(() => CostAnalyticCategoryEnum)
  category: CostAnalyticCategoryEnum

  @Field(() => Float)
  cost: number

  @Field(() => Date)
  date: Date

  @Field(() => String)
  currencyUnit: string
}
