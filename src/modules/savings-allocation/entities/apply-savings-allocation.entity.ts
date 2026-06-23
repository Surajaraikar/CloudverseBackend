import { CriteriaType } from '@common/enums/savings-allocation.enum'
import { Field, ObjectType } from '@nestjs/graphql'
import { IsEnum, IsPositive } from 'class-validator'

@ObjectType()
export class ApplySavingsAllocationEntity {
  @IsEnum(CriteriaType)
  @Field(() => CriteriaType)
  criteriaType: CriteriaType

  @IsPositive()
  @Field(() => String, { nullable: true })
  isSuccessed: boolean
}
