import { Field, InputType } from '@nestjs/graphql'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'

@InputType()
export class DescribePVInput {
  @Field(() => CustomCloudProvider, {
    defaultValue: CustomCloudProvider.ALL_PROVIDERS,
  })
  providers: CustomCloudProvider
}
