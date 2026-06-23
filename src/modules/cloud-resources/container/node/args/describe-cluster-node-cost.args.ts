import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { ArgsType, Field } from '@nestjs/graphql'

@ArgsType()
export class DescribeClusterNodeCostArgs {
  @Field(() => CustomCloudProvider, { nullable: true })
  provider: CustomCloudProvider
}
