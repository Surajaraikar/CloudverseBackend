import { ArgsType, Field, Int } from '@nestjs/graphql'
import moment from 'moment'

@ArgsType()
export class GetCostDailyByProductArgs {
  @Field(() => Date, {
    nullable: true,
    defaultValue: moment.utc().subtract(31, 'days').toDate(),
    description: 'Start date. Default is 31 days ago, at the end of the day.',
  })
  startDate: Date

  @Field(() => Date, {
    nullable: true,
    defaultValue: moment.utc().startOf('day').toDate(),
    description: 'End date. Default is today, at the start of the day.',
  })
  endDate: Date

  @Field(() => Int, {
    nullable: true,
    description: 'Product ID',
  })
  productId: number
}
