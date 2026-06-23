import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetRdsEventSubscriptionDto {
  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxRecords?: number = 100

  @IsOptional()
  @Type(() => String)
  subscriptionName?: string = undefined

  @IsOptional()
  filters?: any[]

  constructor(
    marker?: string,
    maxRecords?: number,
    subscriptionName?: string,
    filters?: any[],
  ) {
    this.marker = marker
    this.maxRecords = maxRecords
    this.subscriptionName = subscriptionName
    this.filters = filters
  }

  toAwsParams() {
    return {
      Marker: this.marker,
      MaxRecords: this.maxRecords,
      SubscriptionName: this.subscriptionName,
      Filters: this.filters,
    }
  }
}
