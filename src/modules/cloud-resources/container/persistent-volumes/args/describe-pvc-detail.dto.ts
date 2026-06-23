import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class DescribePVClaimDetailInput {
  @Field(() => Int)
  id: number
}
