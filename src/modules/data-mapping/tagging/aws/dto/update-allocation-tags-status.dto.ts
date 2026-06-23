import { CostAllocationTagStatusEntry } from '@aws-sdk/client-cost-explorer'
import { Type } from 'class-transformer'
import { IsNotEmpty, ValidateNested } from 'class-validator'
import { CostAllocationTagStatusEntryDto } from './cost-allocation-tag-status-entry.dto'

export class UpdateAllocationTagsStatusDto {
  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => CostAllocationTagStatusEntryDto)
  costAllocationTagsStatus: CostAllocationTagStatusEntry[]

  constructor(costAllocationTagsStatus: CostAllocationTagStatusEntry[]) {
    this.costAllocationTagsStatus = costAllocationTagsStatus
  }

  toAwsParams() {
    return {
      CostAllocationTagsStatus: this.costAllocationTagsStatus,
    }
  }
}
