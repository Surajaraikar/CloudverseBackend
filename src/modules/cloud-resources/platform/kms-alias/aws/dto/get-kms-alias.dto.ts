import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetAWSKmsAliasDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(100)
  maxResults?: number = 100

  constructor(nextToken?: string, maxResults?: number) {
    this.nextToken = nextToken
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      Marker: this.nextToken,
      Limit: this.maxResults,
    }
  }
}
