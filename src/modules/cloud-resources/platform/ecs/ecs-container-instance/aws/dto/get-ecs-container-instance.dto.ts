import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetAWSEcsContainerInstanceDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(100)
  maxResults?: number = 100

  @IsString()
  cluster?: string

  constructor(cluster: string, nextToken?: string, maxResults?: number) {
    this.nextToken = nextToken
    this.maxResults = maxResults
    this.cluster = cluster
  }

  toAwsParams() {
    return {
      nextToken: this.nextToken,
      maxResults: this.maxResults,
      cluster: this.cluster,
    }
  }
}
