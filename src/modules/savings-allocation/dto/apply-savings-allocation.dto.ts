import { DateRange } from '@common/entities/date-range.entity'
import {
  AllocatedUnit,
  CriteriaType,
} from '@common/enums/savings-allocation.enum'
import { ArgsType, Field, Float, InputType, Int } from '@nestjs/graphql'
import { PerspectiveType } from '@prisma/client'
import { IsEnum, Min, ValidateNested } from 'class-validator'

@InputType()
export class ApplySavingsAllocationDto {
  @Field(() => Int)
  perspectiveId: number

  @IsEnum(PerspectiveType)
  @Field(() => PerspectiveType)
  perspectiveType: PerspectiveType

  @Min(0)
  @Field(() => Float, { nullable: true })
  allocatedValue?: number

  @IsEnum(AllocatedUnit)
  @Field(() => AllocatedUnit, { nullable: true })
  allocatedUnit?: AllocatedUnit

  @Field(() => Date, { nullable: true })
  date?: Date
}
@ArgsType()
export class ApplySavingsAllocationArg {
  @Field(() => [ApplySavingsAllocationDto])
  nodes: ApplySavingsAllocationDto[]

  @IsEnum(CriteriaType)
  @Field(() => CriteriaType)
  criteriaType: CriteriaType

  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange
}
