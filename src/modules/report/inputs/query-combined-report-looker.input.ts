import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { IsOptional, IsString, Length } from 'class-validator'
import {
  CombinedReportLookerCategory,
  CombinedReportLookerType,
} from '../enums/combined-report-looker.enum'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'

@InputType()
export class FilterCombinedReportLookerInput {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @Field(() => [CombinedReportLookerCategory], { nullable: true })
  category?: CombinedReportLookerCategory[]

  @IsOptional()
  @Field(() => [CombinedReportLookerType], { nullable: true })
  type?: CombinedReportLookerType[]
}

@InputType()
export class CombinedReportLookerOrderByInput {
  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  name?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  category?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  type?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  createdAt?: keyof typeof SortOrder

  @IsOptional()
  @Field(() => SortOrder, { nullable: true })
  lastRunAt?: keyof typeof SortOrder
}

@ArgsType()
export class QueryCombinedReportLookerInput {
  @IsOptional()
  @Field(() => FilterCombinedReportLookerInput, { nullable: true })
  filter?: FilterCombinedReportLookerInput

  @IsOptional()
  @Field(() => Int, { nullable: true })
  take?: number

  @IsOptional()
  @Field(() => Int, { nullable: true })
  skip?: number

  @IsOptional()
  @Field(() => CombinedReportLookerOrderByInput, { nullable: true })
  orderBy?: CombinedReportLookerOrderByInput

  @IsOptional()
  @Field(() => Date, { nullable: true })
  createdAt?: Date
}
