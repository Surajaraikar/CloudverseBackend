import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class DescribePVDetailInput {
  @Field(() => Int)
  id: number
}
