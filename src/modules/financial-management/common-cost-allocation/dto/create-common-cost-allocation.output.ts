import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CreateCommonCostAllocationOutput {
  @Field(() => Number)
  commonCostAllocationId: number
}
