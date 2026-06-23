import { Field, InputType, Int } from '@nestjs/graphql'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { DateRange } from '@common/entities/date-range.entity'

@InputType()
export class CostAnalyticSummaryInput {
  @Field(() => [Int], { defaultValue: [] })
  accountIds: number[]

  @Field(() => [CustomCloudProvider], {
    defaultValue: [],
  })
  providers: CustomCloudProvider[]

  @Field(() => DateRange)
  period: DateRange
}
