import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { CostAnalyticByIntegration } from './cost-analytic-by-integration.entity'

@ObjectType()
export class PaginatedCostAnalyticByIntegration extends PaginatedAbstraction(
  CostAnalyticByIntegration,
) {}
