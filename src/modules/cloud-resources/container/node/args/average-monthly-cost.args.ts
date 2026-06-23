import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsOptional, IsPositive } from 'class-validator'

const DEFAULT_THREE_MONTHS = 3

@ArgsType()
export class AverageMonthlyCostArgs {
  @Field(() => Int, { defaultValue: DEFAULT_THREE_MONTHS })
  @IsPositive()
  @IsOptional()
  period: number
}
