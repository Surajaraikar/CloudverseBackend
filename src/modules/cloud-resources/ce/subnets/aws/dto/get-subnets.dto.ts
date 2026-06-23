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

export class GetSubnetsDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  subnetIds?: string[]

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(500)
  maxResults?: number = 500

  constructor(nextToken?: string, subnetIds?: string[], maxResults?: number) {
    this.nextToken = nextToken
    this.subnetIds = subnetIds
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      SubnetIds: this.subnetIds,
    }
  }
}
