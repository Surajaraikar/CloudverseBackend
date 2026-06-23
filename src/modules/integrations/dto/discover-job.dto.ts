import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator'

export enum QueueJobPatternEnum {
  JOB_TRIGGER = 'job-trigger',
}

export class DiscoveryJobDto {
  @IsNotEmpty()
  @IsString()
  pattern: QueueJobPatternEnum

  @IsNotEmpty()
  @IsString()
  schedulerJobId: string

  @IsNotEmpty()
  @IsString()
  jobResponseQueue: string

  @IsNotEmpty()
  @IsOptional()
  @IsNumberString()
  integrationId?: number

  @IsNotEmpty()
  @IsOptional()
  @IsNumberString()
  objectId?: number

  @IsNotEmpty()
  @IsNumber()
  triggeredBy: string

  @IsNotEmpty()
  @IsString()
  jobType: string

  @IsOptional()
  @IsNumber()
  policyId?: number

  @IsOptional()
  @IsNumber()
  orgId?: number

  @IsOptional()
  @IsDate()
  runAt?: Date

  @IsNotEmpty()
  @IsString()
  callbackUrl: string

  @IsOptional()
  @IsDate()
  start?: Date

  @IsOptional()
  @IsDate()
  end?: Date
}
