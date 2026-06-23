import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class DescribeClusterNodeArgs {
  @Field(() => Int)
  id!: number
}
