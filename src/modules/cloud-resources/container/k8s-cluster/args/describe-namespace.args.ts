import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class DescribeNamespaceArgs {
  @Field(() => Int)
  id!: number
}
