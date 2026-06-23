import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { ArgsType, Field } from '@nestjs/graphql'

@ArgsType()
export class DescribeClusterCostArgs {
  @Field(() => CustomCloudProvider, { nullable: true })
  provider?: CustomCloudProvider
}
