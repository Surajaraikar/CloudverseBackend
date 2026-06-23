import { IsNotEmpty, IsOptional } from 'class-validator'
import { Field, InputType } from '@nestjs/graphql'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { RecommendationResourceTypeEnum } from '@common/enums/recommendation-resource-type.enum'
import { DateRange } from '@common/entities/date-range.entity'

@InputType()
export class PotentialSavingCurrentMonthByProviderInput {
  @Field(() => Date)
  currentDate: Date

  @Field(() => DateRange, { nullable: true })
  period?: DateRange

  @Field(() => CustomCloudProvider)
  @IsNotEmpty()
  provider: CustomCloudProvider

  @Field(() => [RecommendationResourceTypeEnum], { nullable: true })
  @IsOptional()
  resourceTypeNames?: RecommendationResourceTypeEnum[]
}
