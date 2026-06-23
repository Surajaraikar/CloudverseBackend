import { Integration } from '@prisma/client'
import { ResourceMetricsDataCreateInterface } from './resource-metrics-data.interface'
import { SyncPerformanceMetricsOptionsDto } from '@modules/resource-metrics/dto/sync-peformance-metrics-options.dto'

export interface ResourceMetricsInterface {
  fetchAll(
    jobInfoId: number,
    integration: Integration,
    options?: SyncPerformanceMetricsOptionsDto,
  ): Promise<ResourceMetricsDataCreateInterface[]>

  transform(
    jobInfoId: number,
    rawData: any[],
    ...args: any[]
  ): Promise<ResourceMetricsDataCreateInterface[]>

  getCredentials?(integration: Integration): any
}
