import { Field, InputType, Int } from '@nestjs/graphql'
import { DateRange } from '@common/entities/date-range.entity'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { IsOptional, IsPositive, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'

@InputType()
export class SavingsPlanFilter {
  @IsOptional()
  @Field(() => [Int], { nullable: true })
  integrationId?: number[]

  @IsOptional()
  @Field(() => [String], { nullable: true })
  types?: string[]

  @IsOptional()
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @Field(() => [String], { nullable: true })
  instanceTypes?: string[]

  @IsOptional()
  @Field(() => [String], { nullable: true })
  status?: string[]

  @Field(() => CustomCloudProvider, { nullable: true })
  provider?: CustomCloudProvider

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsPositive()
  id?: number
}

@InputType()
export class SavingsPlanSummaryInput {
  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange

  @Type(() => SavingsPlanFilter)
  @ValidateNested()
  @Field(() => SavingsPlanFilter, { nullable: true })
  filter?: SavingsPlanFilter
}
