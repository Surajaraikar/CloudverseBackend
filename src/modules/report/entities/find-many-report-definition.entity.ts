import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { ReportDefinitionFilterDto } from '../dto/report-definition-filter.dto'

@InputType()
export class ReportDefinitionOrderByInput {
  @Field(() => SortOrder, { nullable: true })
  name?: SortOrder

  @Field(() => SortOrder, { nullable: true })
  category?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  createdAt?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  lastUpdated?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  lastRun?: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true, description: 'Report Type' })
  type!: keyof typeof SortOrder

  @Field(() => SortOrder, { nullable: true })
  granularity!: keyof typeof SortOrder
}

@ArgsType()
export class FindManyReportDefinitionDto {
  @Field(() => ReportDefinitionFilterDto, { nullable: true })
  filter: ReportDefinitionFilterDto

  @Field(() => Int, { nullable: true })
  take?: number

  @Field(() => Int, { nullable: true })
  skip?: number

  @Field(() => ReportDefinitionOrderByInput, { nullable: true })
  orderBy?: ReportDefinitionOrderByInput

  @Field(() => Date, { nullable: true })
  createdOn?: Date
}
