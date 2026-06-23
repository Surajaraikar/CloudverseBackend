import {
  AllocatedUnit,
  CriteriaType,
} from '@common/enums/savings-allocation.enum'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { PerspectiveType } from '@prisma/client'
import { IsEnum, IsOptional, IsPositive, Min } from 'class-validator'

@ObjectType()
export class SavingsAllocationEntity {
  @Field(() => String)
  perspectiveName: string

  @IsPositive()
  @Field(() => Int)
  perspectiveId: number

  @IsEnum(PerspectiveType)
  @Field(() => PerspectiveType)
  perspectiveType: PerspectiveType

  @IsOptional()
  @Field(() => Float, { nullable: true })
  onDemandCost?: number

  @IsOptional()
  @Field(() => Float, { nullable: true })
  trueCost?: number

  @IsOptional()
  @Min(0)
  @Field(() => Float, { nullable: true })
  allocatedValue?: number

  @IsOptional()
  @IsEnum(AllocatedUnit)
  @Field(() => AllocatedUnit, { nullable: true })
  allocatedUnit?: AllocatedUnit

  @IsOptional()
  @IsEnum(CriteriaType)
  @Field(() => CriteriaType, { nullable: true })
  criteriaType?: CriteriaType

  @Field(() => Date, { nullable: true })
  date?: Date
}

@ObjectType()
export class SavingsAllocationResult {
  @Field(() => [SavingsAllocationEntity])
  nodes: Partial<SavingsAllocationEntity>[]

  @Field(() => Boolean, { nullable: true })
  isApplied?: boolean

  @IsEnum(CriteriaType)
  @Field(() => CriteriaType, { nullable: true })
  criteriaType?: CriteriaType
}
