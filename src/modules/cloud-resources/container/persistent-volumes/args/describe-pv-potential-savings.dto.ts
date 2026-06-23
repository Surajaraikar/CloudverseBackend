import { Field, InputType } from '@nestjs/graphql'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { DateRange } from '@common/entities/date-range.entity'

@InputType()
export class DescribePVPotentialSavingsInput {
  @Field(() => CustomCloudProvider, {
    defaultValue: CustomCloudProvider.ALL_PROVIDERS,
  })
  providers: CustomCloudProvider
}
