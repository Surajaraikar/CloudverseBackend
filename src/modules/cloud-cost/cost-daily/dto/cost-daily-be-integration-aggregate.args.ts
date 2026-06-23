import { Field, InputType } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { CostDailyByRegionWhereInput } from '../../../../@generated/prisma-nestjs-graphql/cost-daily-by-region/cost-daily-by-region-where.input'
import { CostDailyWhereInput } from '../../../../@generated/prisma-nestjs-graphql/cost-daily/cost-daily-where.input'

@InputType()
export class CostDailyBeIntegrationAggregateArgs {
  @Field(() => CostDailyWhereInput, { nullable: true })
  @Type(() => CostDailyByRegionWhereInput)
  where?: CostDailyByRegionWhereInput
}
