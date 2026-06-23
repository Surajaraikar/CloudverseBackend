import { IsOptional, IsNotEmpty, IsInt, Min } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { Time } from '@utils'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'

const currentMtd = Time.getCurrentMtd()

@ArgsType()
export class CommonServicesSpendOverTimeArgs {
  @Field(() => CostGranularityEnum, {
    defaultValue: CostGranularityEnum.DAILY,
  })
  frequency: CostGranularityEnum

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  commonServiceIds?: number[]

  @Field(() => Date, { defaultValue: currentMtd.from })
  @IsNotEmpty()
  fromDate: Date

  @Field(() => Date, { defaultValue: currentMtd.to })
  @IsNotEmpty()
  toDate: Date

  @Field(() => Int, { defaultValue: 5 })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  numberOfNodes: number
}
