import { Field, InputType } from '@nestjs/graphql'
import { GenerateReportOnDemandBaseInput } from './gen-report-on-demand-base-input.entity'

@InputType({ description: 'Generate On-Demand PDF Report Input' })
export class GenerateReportOnDemandPDFInput extends GenerateReportOnDemandBaseInput {
  @Field(() => Date, { nullable: false, description: 'Start date' })
  fromDate!: Date

  @Field(() => Date, { nullable: false, description: 'End date' })
  toDate!: Date
}
