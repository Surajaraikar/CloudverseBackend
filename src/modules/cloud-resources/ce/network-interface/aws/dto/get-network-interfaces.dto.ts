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

export class GetNetworkInterfacesDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  networkInterfaceIds?: string[]

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(500)
  maxResults?: number = 500

  constructor(
    nextToken?: string,
    networkInterfaceIds?: string[],
    maxResults?: number,
  ) {
    this.nextToken = nextToken
    this.networkInterfaceIds = networkInterfaceIds
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      NetworkInterfaceIds: this.networkInterfaceIds,
    }
  }
}
