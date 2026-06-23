import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { IsDate, IsNumber, IsOptional, IsString, Length } from 'class-validator'
import {
  LookerReportCategory,
  LookerReportType,
} from '../enums/looker-reports.enums'

@InputType()
export class FilterLookerDashboardInput {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @Field(() => [LookerReportCategory], { nullable: true })
  category?: LookerReportCategory[]

  @IsOptional()
  @Field(() => [LookerReportType], { nullable: true })
  type?: LookerReportType[]
}

@InputType()
export class LookerDashboardOrderByInput {
  @IsOptional()
  @IsString()
  @Field(() => SortOrder, { nullable: true })
  title?: SortOrder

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
export class QueryLookerDashboardInput {
  @IsOptional()
  @Field(() => FilterLookerDashboardInput, { nullable: true })
  filter?: FilterLookerDashboardInput

  @IsOptional()
  @IsNumber()
  @Field(() => Int, { nullable: true })
  take?: number

  @IsOptional()
  @IsNumber()
  @Field(() => Int, { nullable: true })
  skip?: number

  @IsOptional()
  @Field(() => LookerDashboardOrderByInput, { nullable: true })
  orderBy?: LookerDashboardOrderByInput

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
  createdAt?: Date
}
