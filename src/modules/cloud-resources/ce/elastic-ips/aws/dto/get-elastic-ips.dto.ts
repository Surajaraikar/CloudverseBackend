import { Type } from 'class-transformer'
import { IsArray, IsOptional, ValidateNested } from 'class-validator'

export class GetElasticIpsDto {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  publicIps?: string[]

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  allocationIds?: string[]

  constructor(publicIps?: string[], allocationIds?: string[]) {
    this.publicIps = publicIps
    this.allocationIds = allocationIds
  }

  toAwsParams() {
    return {
      PublicIps: this.publicIps,
      AllocationIds: this.publicIps,
    }
  }
}
