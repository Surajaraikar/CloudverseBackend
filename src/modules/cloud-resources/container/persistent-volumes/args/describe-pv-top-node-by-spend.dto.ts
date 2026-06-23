import { Field, InputType } from '@nestjs/graphql'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'

@InputType()
export class DescribePVTopNodeBySpendInput {
  @Field(() => CustomCloudProvider, {
    defaultValue: CustomCloudProvider.ALL_PROVIDERS,
  })
  providers: CustomCloudProvider
}
