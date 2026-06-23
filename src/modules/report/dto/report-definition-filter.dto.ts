import { Field, InputType } from '@nestjs/graphql'
import { IsOptional, IsString, Length } from 'class-validator'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'
import { ReportStatus } from '@common/enums/report-status.enum'

@InputType()
export class ReportDefinitionFilterDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @Field(() => [ReportCategoryType], { nullable: true })
  category?: ReportCategoryType[]

  @IsOptional()
  @Field(() => Date, { nullable: true })
  createdOn?: Date | undefined

  @IsOptional()
  @Field(() => [ReportGranularityType], { nullable: true })
  granularity?: ReportGranularityType[]

  @IsOptional()
  @Field(() => [ReportStatus], { nullable: true })
  status?: ReportStatus[]
}
