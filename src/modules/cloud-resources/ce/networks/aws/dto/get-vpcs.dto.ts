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

export class GetVpcsDto {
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
  vpcIds?: string[]

  constructor(nextToken?: string, maxResults?: number, vpcIds?: string[]) {
    this.nextToken = nextToken
    this.maxResults = maxResults
    this.vpcIds = vpcIds
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      VpcIds: this.vpcIds,
    }
  }
}
