import { Field, ObjectType } from '@nestjs/graphql'
import { AssetSummaryByIntegration } from './asset-summary-by-integration.entity'
import { CostSummaryByIntegration } from './cost-summary-by-integration.entity'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'

@ObjectType()
export class AssetCostCardViewByIntegration extends CostSummaryByIntegration {
  @Field(() => [AssetSummaryByIntegration])
  details: AssetSummaryByIntegration[]
}

@ObjectType()
export class PaginatedAssetCostCardView extends PaginatedAbstraction(
  CostSummaryByIntegration,
) {}
