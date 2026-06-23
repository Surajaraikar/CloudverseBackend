import { Type } from 'class-transformer'
import { IsArray, IsBoolean, IsOptional, ValidateNested } from 'class-validator'

export class GetZonesDto {
  @IsOptional()
  @IsBoolean()
  private allAvailabilityZones?: boolean = true

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  private zoneIds?: string[]

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  private zoneNames?: string[]

  constructor(
    allAvailabilityZones?: boolean,
    zoneIds?: string[],
    zoneNames?: string[],
  ) {
    this.allAvailabilityZones = allAvailabilityZones
    this.zoneIds = zoneIds
    this.zoneNames = zoneNames
  }

  toAwsParams() {
    return {
      AllAvailabilityZones: this.allAvailabilityZones,
      ZoneIds: this.zoneIds,
      ZoneNames: this.zoneNames,
    }
  }
}
