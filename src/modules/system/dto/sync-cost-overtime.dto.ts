import { DateRange } from '@common/entities/date-range.entity'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { CloudProvider } from '@prisma/client'

@ArgsType()
export class SyncCostOverTimeDto {
  @Field(() => [Int], { nullable: true })
  orgIds?: number[]

  @Field(() => DateRange, { nullable: true })
  dateRange?: DateRange

  @Field(() => [CloudProvider], { nullable: true })
  providers?: CloudProvider[]
}
