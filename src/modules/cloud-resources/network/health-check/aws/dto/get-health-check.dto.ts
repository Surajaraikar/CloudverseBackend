import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetHealthCheckDto {
  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxItems?: number = 100

  constructor(marker?: string, maxItems?: number) {
    this.marker = marker
    this.maxItems = maxItems
  }

  toAwsParams() {
    return {
      Marker: this.marker,
      MaxItems: this.maxItems,
    }
  }
}
