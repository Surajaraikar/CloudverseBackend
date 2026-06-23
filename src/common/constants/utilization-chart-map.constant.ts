import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

export const UTILIZATION_CHART_MAP: Partial<
  Record<ResourceTypeEnum, Partial<Record<CloudProvider, PerformanceMetricsTypeEnum[]>>>
> = {
  [ResourceTypeEnum.CE_INSTANCE]: {
    [CloudProvider.AWS]: [
      PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      PerformanceMetricsTypeEnum.MEMORY_USAGE,
      PerformanceMetricsTypeEnum.NETWORK_IN,
      PerformanceMetricsTypeEnum.NETWORK_OUT,
    ],
    [CloudProvider.AZURE]: [
      PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      PerformanceMetricsTypeEnum.MEMORY_USAGE,
    ],
    [CloudProvider.GCP]: [
      PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      PerformanceMetricsTypeEnum.MEMORY_USAGE,
      PerformanceMetricsTypeEnum.NETWORK_IN,
      PerformanceMetricsTypeEnum.NETWORK_OUT,
    ],
  },
  [ResourceTypeEnum.STORAGE_OBJECT]: {
    [CloudProvider.AZURE]: [
      PerformanceMetricsTypeEnum.AZURE_STORAGE_USED_CAPACITY_METRIC,
    ],
    [CloudProvider.AWS]: [
      PerformanceMetricsTypeEnum.STORAGE_S3_SIZE_BYTE,
      PerformanceMetricsTypeEnum.STORAGE_NUMBER_OF_OBJECT,
    ],
  },
}
