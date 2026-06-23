import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class DescribeClustersUtilizationChartArgs {
  @Field(() => Date, { nullable: true })
  startDate: Date

  @Field(() => Date, { nullable: true })
  endDate: Date

  @Field(() => String, { nullable: true, defaultValue: 'DAILY' })
  period: string

  @Field(() => Int, { nullable: true })
  clusterId: number
}
