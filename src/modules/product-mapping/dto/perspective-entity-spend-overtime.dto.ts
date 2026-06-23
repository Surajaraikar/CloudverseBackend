import { ArgsType, Field } from '@nestjs/graphql'
import { BaseProductListDto } from './base-product-list.dto'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'

@ArgsType()
export class PerspectiveEntitySpendOvertimeDto extends BaseProductListDto {
  @Field(() => CostGranularityEnum)
  granularity: CostGranularityEnum

  @Field(() => Boolean, { defaultValue: false })
  includeBudget: boolean
}
