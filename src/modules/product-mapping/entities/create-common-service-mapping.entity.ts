import { ObjectType, Field, Int, Float } from '@nestjs/graphql'
import { CommonServiceAllocationMode } from '@prisma/client'

@ObjectType()
export class CreateCommonServiceMappingEntity {
  @Field(() => Int)
  id: number

  @Field(() => Int, { nullable: false })
  commonServiceId: number

  @Field(() => String)
  type: CommonServiceAllocationMode

  @Field(() => Float)
  percentValue: number
}
