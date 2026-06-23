import { CostAllocationTagStatus } from '@aws-sdk/client-cost-explorer'
import { IsEnum, IsNotEmpty, IsString } from 'class-validator'

export class CostAllocationTagStatusEntryDto {
  @IsNotEmpty()
  @IsEnum(CostAllocationTagStatus)
  Status: CostAllocationTagStatus

  @IsNotEmpty()
  @IsString()
  TagKey: string

  constructor(Status: CostAllocationTagStatus, TagKey: string) {
    this.Status = Status
    this.TagKey = TagKey
  }
}
