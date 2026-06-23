import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class OverviewNodesArgs {
  @Field(() => Int, { nullable: true })
  onDemand: number

  @Field(() => Int, { nullable: true })
  spot: number

  @Field(() => Int, { nullable: true })
  reserved: number
}
