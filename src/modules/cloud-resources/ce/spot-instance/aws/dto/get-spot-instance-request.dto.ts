import { Type } from 'class-transformer'
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'

export class GetSpotInstanceRequestsDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  spotInstanceRequestIds?: string[]

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(500)
  maxResults?: number = 500

  constructor(
    nextToken?: string,
    spotInstanceRequestIds?: string[],
    maxResults?: number,
  ) {
    this.nextToken = nextToken
    this.spotInstanceRequestIds = spotInstanceRequestIds
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      SpotInstanceRequestIds: this.spotInstanceRequestIds,
    }
  }
}
