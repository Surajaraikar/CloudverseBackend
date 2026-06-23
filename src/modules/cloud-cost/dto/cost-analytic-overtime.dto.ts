import { Field, InputType } from '@nestjs/graphql'
import { ProductReportFrequency } from '@modules/product-mapping/dto/product-report.dto'
import { CostAnalyticSummaryInput } from './cost-analytic-summary.dto'

@InputType()
export class CostAnalyticOvertimeInput extends CostAnalyticSummaryInput {
  @Field(() => ProductReportFrequency, {
    defaultValue: ProductReportFrequency.MONTHLY,
  })
  frequency: ProductReportFrequency
}
