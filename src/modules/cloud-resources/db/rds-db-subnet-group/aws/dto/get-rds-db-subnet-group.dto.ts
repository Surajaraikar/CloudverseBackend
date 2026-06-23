import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetRdsDBSubnetGroupDto {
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
  dbSubnetGroupName?: string = undefined

  @IsOptional()
  filters?: any[]

  constructor(
    marker?: string,
    maxRecords?: number,
    dbSubnetGroupName?: string,
    filters?: any[],
  ) {
    this.marker = marker
    this.maxRecords = maxRecords
    this.dbSubnetGroupName = dbSubnetGroupName
    this.filters = filters
  }

  toAwsParams() {
    return {
      Marker: this.marker,
      MaxRecords: this.maxRecords,
      DBSubnetGroupName: this.dbSubnetGroupName,
      Filters: this.filters,
    }
  }
}
