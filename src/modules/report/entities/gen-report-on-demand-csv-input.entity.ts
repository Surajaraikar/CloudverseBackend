import { Field, InputType } from '@nestjs/graphql'
import { GenerateReportOnDemandBaseInput } from './gen-report-on-demand-base-input.entity'

@InputType({ description: 'Generate On-Demand CSV Report Input' })
export class GenerateReportOnDemandCSVInput extends GenerateReportOnDemandBaseInput {
  @Field(() => Date, { nullable: false, description: 'Start date' })
  fromDate!: Date

  @Field(() => Date, { nullable: false, description: 'End date' })
  toDate!: Date
}
