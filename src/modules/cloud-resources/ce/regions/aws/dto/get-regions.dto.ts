import { IsBoolean, IsOptional } from 'class-validator'

export class GetRegionDto {
  @IsOptional()
  @IsBoolean()
  private includeAvailabilityZones?: boolean

  @IsOptional()
  @IsBoolean()
  private includeRelationalDatabaseAvailabilityZones?: boolean

  constructor(
    includeAvailabilityZones?: boolean,
    includeRelationalDatabaseAvailabilityZones?: boolean,
  ) {
    this.includeAvailabilityZones = includeAvailabilityZones
    this.includeRelationalDatabaseAvailabilityZones =
      includeRelationalDatabaseAvailabilityZones
  }

  toAwsParams() {
    return {
      includeAvailabilityZones: this.includeAvailabilityZones,
      includeRelationalDatabaseAvailabilityZones:
        this.includeRelationalDatabaseAvailabilityZones,
    }
  }
}
