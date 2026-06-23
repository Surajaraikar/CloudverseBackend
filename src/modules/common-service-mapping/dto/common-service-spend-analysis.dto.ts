import { IsOptional, IsNotEmpty, IsInt, Min } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { Time } from '@utils'

const currentMtd = Time.getCurrentMtd()

@ArgsType()
export class CommonServicesSpendAnalysisArgs {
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
