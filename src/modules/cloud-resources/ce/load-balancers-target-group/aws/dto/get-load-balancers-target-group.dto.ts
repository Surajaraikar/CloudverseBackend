import { Type } from 'class-transformer'
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator'

export class GetLBTargetGroupDto {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  targetGroups?: string[]

  @IsOptional()
  @IsString()
  marker?: string

  constructor(targetGroups?: string[], marker?: string) {
    this.targetGroups = targetGroups
    this.marker = marker
  }

  toAwsParams() {
    return {
      TargetGroups: this.targetGroups,
      Marker: this.marker,
    }
  }
}
