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

export class GetSnapshotsDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  ownerIds?: string[]

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(500)
  maxResults?: number = 500

  constructor(nextToken?: string, ownerIds?: string[], maxResults?: number) {
    this.nextToken = nextToken
    this.ownerIds = ownerIds
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      OwnerIds: this.ownerIds,
    }
  }
}
