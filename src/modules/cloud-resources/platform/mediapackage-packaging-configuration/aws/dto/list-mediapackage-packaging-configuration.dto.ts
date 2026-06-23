import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class ListAwsMediapackagePackagingConfigurationDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsString()
  packagingGroupId?: string

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(100)
  maxResults?: number = 100

  constructor(
    nextToken?: string,
    packagingGroupId?: string,
    maxResults?: number,
  ) {
    this.nextToken = nextToken
    this.packagingGroupId = packagingGroupId
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      PackagingGroupId: this.packagingGroupId,
      MaxResults: this.maxResults,
    }
  }
}
