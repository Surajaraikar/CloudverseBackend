import { InputType, Field } from '@nestjs/graphql'

@InputType()
export class ApplyCommonCostAllocationInput {
  // Month selection
  @Field(() => Date, {
    description: 'Month selection',
  })
  date: Date
}
