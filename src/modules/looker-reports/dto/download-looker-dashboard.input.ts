import { ArgsType, Field } from '@nestjs/graphql'
import { IsDate, IsEnum, IsOptional, IsString } from 'class-validator'
import { LookerReportFileType } from '../enums/looker-reports.enums'

@ArgsType()
export class DownloadLookerDashboardInput {
  @Field(() => String, { nullable: false })
  @IsString()
  id: string

  @Field(() => Date, { nullable: true })
  @IsDate()
  @IsOptional()
  fromDate?: Date

  @Field(() => Date, { nullable: true })
  @IsDate()
  @IsOptional()
  toDate?: Date

  @Field(() => LookerReportFileType, { nullable: false })
  @IsEnum(LookerReportFileType)
  fileType: LookerReportFileType
}
