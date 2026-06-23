import { ArgsType } from '@nestjs/graphql'
import { SummarizeCostAnomalyBaseArgs } from './summarize-cost-anomaly-base.args'

@ArgsType()
export class SummarizeTenantCostAnomalyArgs extends SummarizeCostAnomalyBaseArgs {}
