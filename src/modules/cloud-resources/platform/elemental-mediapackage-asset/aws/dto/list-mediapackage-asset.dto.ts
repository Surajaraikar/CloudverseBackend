import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class ListAwsMediapackageAssetDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(100)
  maxResults?: number = 100

  @IsOptional()
  @IsString()
  packagingGroupId?: string

  constructor(
    nextToken?: string,
    maxResults?: number,
    packagingGroupId?: string,
  ) {
    this.nextToken = nextToken
    this.maxResults = maxResults
    this.packagingGroupId = packagingGroupId
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      PackagingGroupId: this.packagingGroupId,
    }
  }
}
