import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetRdsDBSnapshotDto {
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
  dbInstanceIdentifier?: string = undefined

  @IsOptional()
  @Type(() => String)
  dbSnapshotIdentifier?: string = undefined

  @IsOptional()
  @Type(() => String)
  dbiResourceId?: string

  @IsOptional()
  @Type(() => Boolean)
  includePublic?: boolean

  @IsOptional()
  @Type(() => Boolean)
  includeShared?: boolean

  @IsOptional()
  @IsString()
  snapshotType?: string

  @IsOptional()
  filters?: any[]

  constructor(
    marker?: string,
    maxRecords?: number,
    dbInstanceIdentifier?: string,
    dbSnapshotIdentifier?: string,
    dbiResourceId?: string,
    includePublic?: boolean,
    includeShared?: boolean,
    snapshotType?: string,
    filters?: any[],
  ) {
    this.marker = marker
    this.maxRecords = maxRecords
    this.dbInstanceIdentifier = dbInstanceIdentifier
    this.dbSnapshotIdentifier = dbSnapshotIdentifier
    this.dbiResourceId = dbiResourceId
    this.includePublic = includePublic
    this.includeShared = includeShared
    this.snapshotType = snapshotType
    this.filters = filters
  }

  toAwsParams() {
    return {
      Marker: this.marker,
      MaxRecords: this.maxRecords,
      DBInstanceIdentifier: this.dbInstanceIdentifier,
      DBSnapshotIdentifier: this.dbSnapshotIdentifier,
      DbiResourceId: this.dbiResourceId,
      IncludePublic: this.includePublic,
      IncludeShared: this.includeShared,
      SnapshotType: this.snapshotType,
      Filters: this.filters,
    }
  }
}
