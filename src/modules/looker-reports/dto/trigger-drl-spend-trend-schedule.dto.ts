import { ArgsType, Field, Int, ObjectType } from '@nestjs/graphql'
import { IsEnum, IsNumber, IsOptional } from 'class-validator'
import { PerspectiveSpendTrendType } from '../enums/looker-reports.enums'

@ObjectType()
class Filters {
  @Field(() => [String], { nullable: true })
  unit_head?: string[]

  @Field(() => [String], { nullable: true })
  unit?: string[]

  @Field(() => [String], { nullable: true })
  master_tag?: string[]

  @Field(() => [String], { nullable: true })
  providers?: string[]
}

@ObjectType()
class FinancialYearPeriod {
  @Field(() => String, { nullable: false })
  startDate: string

  @Field(() => String, { nullable: false })
  endDate: string
}

@ArgsType()
export class TriggerDrlSpendTrendScheduleDto {
  @Field(() => Int, { nullable: false })
  @IsNumber()
  orgId: number

  @Field(() => Filters, { nullable: true })
  @IsOptional()
  filters?: Filters

  @Field(() => FinancialYearPeriod, { nullable: false })
  financialYearPeriod: FinancialYearPeriod

  @Field(() => [String], { nullable: false })
  emails: string[]

  @Field(() => String, { nullable: false })
  dashboardId: string

  @Field(() => PerspectiveSpendTrendType, { nullable: false })
  @IsEnum(PerspectiveSpendTrendType)
  type: PerspectiveSpendTrendType
}
