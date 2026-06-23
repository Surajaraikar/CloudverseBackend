import { Field, InputType } from '@nestjs/graphql'
import { IsNotEmpty } from 'class-validator'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { DateRange } from '@common/entities/date-range.entity'

@InputType()
export class CostCurrentMonthByProviderInput {
  @Field(() => Date)
  currentDate: Date

  @Field(() => DateRange, { nullable: true })
  period?: DateRange

  @Field(() => CustomCloudProvider)
  @IsNotEmpty()
  provider: CustomCloudProvider

  @Field(() => [ResourceTypeEnum], { nullable: true })
  resourceTypeNames?: Array<ResourceTypeEnum>
}
