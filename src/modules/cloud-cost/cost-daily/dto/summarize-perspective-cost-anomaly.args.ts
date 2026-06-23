import { ArgsType, Field, Int } from '@nestjs/graphql'
import { SummarizeCostAnomalyBaseArgs } from './summarize-cost-anomaly-base.args'

@ArgsType()
export class SummarizePerspectiveCostAnomalyArgs extends SummarizeCostAnomalyBaseArgs {
  @Field(() => Int, {
    nullable: true,
    description: 'Perspective ID',
  })
  perspectiveId: number
}
