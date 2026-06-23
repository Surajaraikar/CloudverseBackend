import { PerformanceMetricsTypeEnum } from '../../../@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { ResourceMetricsDataCreateInterface } from '../../interfaces/resource-metrics-data.interface'

export default function AzureMetricsCeInstanceTransform(
  jobInfoId: number,
  instancesMetrics: any,
): ResourceMetricsDataCreateInterface[] {
  const result: ResourceMetricsDataCreateInterface[] = []
  instancesMetrics.forEach((metric: any) => {
    const { resourceregion, value } = metric
    // Only fetch one metric per request so the array will always have one element
    const metricInfo = value[0]
    const { id, unit, timeseries } = metricInfo
    // We only collect the average value so the timeseries array will always have one element
    if (timeseries.length > 0 && timeseries[0].data?.length > 0) {
      timeseries[0].data.forEach((metricValue) => {
        result.push({
          jobInfoId,
          type: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
          regionId: resourceregion,
          cloudId: id,
          datetime: new Date(metricValue.timeStamp),
          avgValue: metricValue.average,
          unit,
        })
      })
    }
  })
  return result
}
