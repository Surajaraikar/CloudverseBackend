import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetHostedZoneDto {
  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxItems?: number = 100

  @IsOptional()
  @Type(() => String)
  delegationSetId?: string

  constructor(marker?: string, maxItems?: number, delegationSetId?: string) {
    this.marker = marker
    this.maxItems = maxItems
    this.delegationSetId = delegationSetId
  }

  toAwsParams() {
    return {
      Marker: this.marker,
      MaxItems: this.maxItems,
      DelegationSetId: this.delegationSetId,
    }
  }
}
