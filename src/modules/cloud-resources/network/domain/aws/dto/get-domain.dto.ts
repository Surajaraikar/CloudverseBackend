import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'
import { SortCondition } from '@aws-sdk/client-route-53-domains'

export class GetAwsDomainDto {
  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxItems?: number = 100

  @IsOptional()
  sortCondition?: SortCondition

  constructor(
    marker?: string,
    sortCondition?: SortCondition,
    maxItems?: number,
  ) {
    this.marker = marker
    this.maxItems = maxItems
    this.sortCondition = sortCondition
  }

  toAwsParams() {
    return {
      Marker: this.marker,
      MaxItems: this.maxItems,
      SortCondition: this.sortCondition,
    }
  }
}
