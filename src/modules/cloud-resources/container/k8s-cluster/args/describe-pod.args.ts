import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class DescribePodArgs {
  @Field(() => Int)
  id!: number
}
