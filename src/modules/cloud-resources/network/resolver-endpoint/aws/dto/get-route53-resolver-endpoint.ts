import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetRoute53ResolverEndpointDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxResults?: number = 100

  @IsOptional()
  filters?: any[]

  constructor(nextToken?: string, maxResults?: number, filters?: any[]) {
    this.nextToken = nextToken
    this.maxResults = maxResults
    this.filters = filters
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      Filters: this.filters,
    }
  }
}
