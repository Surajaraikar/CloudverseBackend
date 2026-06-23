import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetAWSEcsTaskDefinitionDto {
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
      nextToken: this.nextToken,
      maxResults: this.maxResults,
    }
  }
}
