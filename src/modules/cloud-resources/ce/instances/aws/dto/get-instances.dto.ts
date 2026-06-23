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

export class GetInstancesDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(500)
  maxResults?: number = 500

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  instanceIds?: string[]

  constructor(nextToken?: string, maxResults?: number, instanceIds?: string[]) {
    this.nextToken = nextToken
    this.maxResults = maxResults
    this.instanceIds = instanceIds
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      InstanceIds: this.instanceIds,
    }
  }
}
