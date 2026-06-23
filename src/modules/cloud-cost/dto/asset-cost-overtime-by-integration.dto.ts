import { Field, InputType } from '@nestjs/graphql'
import { AssetCostCardViewByIntegrationInput } from './asset-cost-card-view-by-integration.dto'
import { ProductReportFrequency } from '@modules/product-mapping/dto/product-report.dto'

@InputType()
export class AssetCostOvertimeByIntegrationInput extends AssetCostCardViewByIntegrationInput {
  @Field(() => ProductReportFrequency)
  frequency: ProductReportFrequency
}
