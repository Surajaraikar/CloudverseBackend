import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsEnum, IsNumber, IsOptional } from 'class-validator'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { DateRange } from '@common/entities/date-range.entity'

@ArgsType()
export class GetBackupDto {
  @Field(() => Int, { nullable: false })
  @IsNumber()
  orgId: number

  @Field(() => AwsRegionsEnum, { nullable: true })
  @IsEnum(() => AwsRegionsEnum)
  @IsOptional()
  region?: AwsRegionsEnum

  @Field(() => DateRange, { nullable: true })
  @IsOptional()
  period?: DateRange

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  isGet30Days?: boolean
}
