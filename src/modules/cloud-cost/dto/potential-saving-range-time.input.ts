import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { Field, InputType } from '@nestjs/graphql'
import { IsNotEmpty } from 'class-validator'

@InputType()
export class PotentialSavingRangeTimeInput {
  @Field(() => CustomCloudProvider)
  @IsNotEmpty()
  provider: CustomCloudProvider

  @Field(() => Date, { nullable: true })
  currentDate?: Date

  @Field(() => Date, { nullable: true })
  startDate?: Date

  @Field(() => Date, { nullable: true })
  endDate?: Date
}
