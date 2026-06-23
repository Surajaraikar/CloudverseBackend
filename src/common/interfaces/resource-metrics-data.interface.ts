import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

export interface ResourceMetricsDataInterface {
  type: PerformanceMetricsTypeEnum
  unit: string
  datetime: Date
  label?: string
  regionId?: string
  cloudId: string
  avgValue?: number
  minValue?: number
  maxValue?: number
  totalValue?: number
}

export interface ResourceMetricsDataCreateInterface
  extends ResourceMetricsDataInterface {
  jobInfoId: number
}
