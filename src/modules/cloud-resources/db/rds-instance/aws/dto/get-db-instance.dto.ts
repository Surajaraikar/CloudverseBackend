import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetDBInstanceDto {
  @IsOptional()
  @Type(() => String)
  dbInstanceIdentifier?: string

  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxRecords?: number = 100

  constructor(
    dbInstanceIdentifier?: string,
    marker?: string,
    maxRecords?: number,
  ) {
    this.dbInstanceIdentifier = dbInstanceIdentifier
    this.marker = marker
    this.maxRecords = maxRecords
  }

  toAwsParams() {
    return {
      DBInstanceIdentifier: this.dbInstanceIdentifier,
      Marker: this.marker,
      MaxRecords: this.maxRecords,
    }
  }
}
