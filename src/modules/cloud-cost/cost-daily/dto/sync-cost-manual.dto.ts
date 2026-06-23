import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class SyncCsCostDailyDto {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  orgId?: number

  @Field(() => Date, { nullable: true })
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  toDate?: Date

  @Field(() => Array<number>, { nullable: true })
  @IsOptional()
  commonServicesIds?: number[]
}
