import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetElastiCachesDto {
  @IsOptional()
  @IsString()
  cacheClusterId?: string

  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxRecords?: number = 100

  @IsOptional()
  @Type(() => Boolean)
  showCacheClustersNotInReplicationGroups?: boolean

  @IsOptional()
  @Type(() => Boolean)
  showCacheNodeInfo?: boolean

  constructor(
    cacheClusterId?: string,
    marker?: string,
    maxRecords?: number,
    showCacheClustersNotInReplicationGroups?: boolean,
    showCacheNodeInfo?: boolean,
  ) {
    this.showCacheClustersNotInReplicationGroups =
      showCacheClustersNotInReplicationGroups
    this.showCacheNodeInfo = showCacheNodeInfo
    this.marker = marker
    this.cacheClusterId = cacheClusterId
    this.maxRecords = maxRecords
  }

  toAwsParams() {
    return {
      DBClusterIdentifier: this.showCacheClustersNotInReplicationGroups,
      Marker: this.marker,
      MaxRecords: this.maxRecords,
      CacheClusterId: this.cacheClusterId,
      ShowCacheNodeInfo: this.showCacheNodeInfo,
    }
  }
}
