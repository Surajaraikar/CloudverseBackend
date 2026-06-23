import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class SyncCommonServiceCostDto {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  orgId?: number

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  isHistorical?: boolean

  @Field(() => Int, { nullable: true })
  @IsOptional()
  integrationId?: number

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  commonServiceIds?: number[]

  @Field(() => Date, { nullable: true })
  @IsOptional()
  startDate?: Date

  @Field(() => Date, { nullable: true })
  @IsOptional()
  endDate?: Date
}
