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

export class GetNatGatewaysDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  natGatewayIds?: string[]

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(500)
  maxResults?: number = 500

  constructor(
    nextToken?: string,
    natGatewayIds?: string[],
    maxResults?: number,
  ) {
    this.nextToken = nextToken
    this.natGatewayIds = natGatewayIds
    this.maxResults = maxResults
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      NatGatewayIds: this.natGatewayIds,
    }
  }
}
