import { Field, InputType, Int } from '@nestjs/graphql'
import { ReportType } from '@common/enums/report-type.enum'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'

@InputType()
export class CreateReportDefinitionInput {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: false })
  name!: string

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field(() => ReportCategoryType, { nullable: true })
  category?: ReportCategoryType

  @Field(() => ReportGranularityType, { nullable: true })
  granularity?: ReportGranularityType

  @Field(() => Date, { nullable: true })
  expiryDate?: Date

  @Field(() => ReportType, { nullable: true })
  type?: ReportType
}
