import { ArgsType, Field } from '@nestjs/graphql'
import moment from 'moment'

@ArgsType()
export class GetCostDailyByTenantPredArgs {
  @Field(() => Date, {
    nullable: true,
    defaultValue: moment().subtract(30, 'days').toDate(),
    description: 'Start date. Default is 30 days ago',
  })
  startDate: Date

  @Field(() => Date, {
    nullable: true,
    defaultValue: moment().toDate(),
    description: 'End date. Default is today',
  })
  endDate: Date
}
