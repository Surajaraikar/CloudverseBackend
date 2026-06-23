import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetDBClusterDto {
  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxRecords?: number = 100

  @IsOptional()
  @Type(() => String)
  dbClusterIdentifier?: string

  constructor(
    marker?: string,
    maxRecords?: number,
    dbClusterIdentifier?: string,
  ) {
    this.dbClusterIdentifier = dbClusterIdentifier
    this.marker = marker
    this.maxRecords = maxRecords
  }

  toAwsParams() {
    return {
      DBClusterIdentifier: this.dbClusterIdentifier,
      Marker: this.marker,
      MaxRecords: this.maxRecords,
    }
  }
}
