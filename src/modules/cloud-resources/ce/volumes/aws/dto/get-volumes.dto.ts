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

export class GetVolumesDto {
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
  volumeIds?: string[]

  constructor(nextToken?: string, maxResults?: number, volumeIds?: string[]) {
    this.nextToken = nextToken
    this.maxResults = maxResults
    this.volumeIds = volumeIds
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
      MaxResults: this.maxResults,
      VolumeIds: this.volumeIds,
    }
  }
}
