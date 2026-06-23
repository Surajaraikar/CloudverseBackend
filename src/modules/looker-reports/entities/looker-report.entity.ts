import { Field, ObjectType } from '@nestjs/graphql'
import {
  LookerReportCategory,
  LookerReportType,
} from '../enums/looker-reports.enums'
import { IsDate, IsOptional, IsString } from 'class-validator'

@ObjectType()
export class LookerReportEntity {
  @IsString()
  @Field(() => String, { nullable: false })
  id!: string

  @IsString()
  @Field(() => String, { nullable: false })
  dashboardId!: string

  @IsString()
  @Field(() => String, { nullable: false })
  title!: string

  @IsOptional()
  @Field(() => LookerReportCategory, { nullable: true })
  category?: LookerReportCategory

  @Field(() => LookerReportType, { nullable: false })
  type: LookerReportType

  @IsDate()
  @Field(() => Date, { nullable: false })
  createdAt: Date

  @IsDate()
  @Field(() => Date, { nullable: false })
  lastRunAt: Date

  @IsString()
  @Field(() => String, { nullable: true })
  insights?: string
}
