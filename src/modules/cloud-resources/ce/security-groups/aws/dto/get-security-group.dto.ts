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

export class GetSecurityGroupsDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  groupIds?: string[]

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  groupNames?: string[]

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(500)
  maxResults?: number = 500

  constructor(
    nextToken?: string,
    groupIds?: string[],
    groupNames?: string[],
    maxResults?: number,
  ) {
    this.nextToken = nextToken
    this.groupIds = groupIds
    this.groupNames = groupNames
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      GroupNames: this.groupNames,
      GroupIds: this.groupIds,
    }
  }
}
