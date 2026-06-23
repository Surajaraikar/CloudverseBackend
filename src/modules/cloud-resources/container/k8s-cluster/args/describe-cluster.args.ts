import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class DescribeClusterArgs {
  @Field(() => Int)
  id!: number
}
