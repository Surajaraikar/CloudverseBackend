import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ArgsType, Field } from '@nestjs/graphql'

@ArgsType()
export class DescribeTheAverageCostArgs {
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @Field(() => String, { nullable: true })
  frequency?: string
}
