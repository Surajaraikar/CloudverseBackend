import { Injectable } from '@nestjs/common'
import {
  AzureBaseMetricsService,
  AzureMetricListDatumInterface,
  METRIC_VALUE_FIELD_MAPPING,
} from '@modules/resource-metrics/base-metrics/azure-base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { SecurityService } from '../../security/security.service'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

@Injectable()
export class AzureVolumeWriteIOPSPercentMetricsService extends AzureBaseMetricsService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(
      prisma,
      AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_IOPS_PERCENT,
      securityService,
    )
  }

  getResourceTypeName(): ResourceTypeEnum[] {
    return [ResourceTypeEnum.CE_VOLUME]
  }

  transform(
    jobInfoId: number,
    rawData: AzureMetricListDatumInterface[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    // eslint-disable-next-line no-async-promise-executor
    return new Promise(async (resolve, reject) => {
      if (rawData.length) {
        const cloudIds = rawData.map((item) => item.cloudId)
        const jobInfo = await this.prisma.jobInfo.findFirst({
          where: {
            id: jobInfoId,
          },
          include: {
            integration: true,
          },
        })
        const resourcesData = await this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              cloudId: {
                in: cloudIds,
              },
              isDeleted: false,
              jobInfo: {
                integration: {
                  id: jobInfo.integration.id,
                  isDeleted: false,
                },
                resourceType: {
                  name: ResourceTypeEnum.CE_VOLUME,
                },
              },
            },
          })
        if (resourcesData) {
          const capacityMapping = {}
          for (const item of resourcesData) {
            if (!capacityMapping[item.cloudId]) {
              const { diskIopsReadWrite } = item.variant as any
              const capacityIOPS = diskIopsReadWrite
              capacityMapping[item.cloudId] = +capacityIOPS
            }
          }

          const result: ResourceMetricsDataCreateInterface[] = []
          rawData.forEach((metric: AzureMetricListDatumInterface) => {
            const capacity = capacityMapping[metric.cloudId]
            if (capacity || capacity === 0) {
              if (!metric) return
              const { resourceregion, value, cloudId } = metric
              const metricInfo = value[0]
              const { timeseries } = metricInfo
              if (timeseries.length > 0 && timeseries[0].data?.length > 0) {
                timeseries[0].data.forEach((metricValue) => {
                  const avgValue =
                    METRIC_VALUE_FIELD_MAPPING[this.namespace] === 'average'
                      ? metricValue['average']
                      : undefined
                  const totalValue =
                    METRIC_VALUE_FIELD_MAPPING[this.namespace] === 'total'
                      ? metricValue['total']
                      : undefined

                  let agvUsagePercent = 0
                  if (capacity) {
                    agvUsagePercent = (avgValue / capacity) * 100
                  }

                  result.push({
                    jobInfoId,
                    type: PerformanceMetricsTypeEnum.VOLUME_WRITE_IOPS_PERCENT,
                    regionId: resourceregion,
                    cloudId,
                    datetime: new Date(metricValue.timeStamp),
                    avgValue: agvUsagePercent,
                    totalValue,
                    unit: 'Percent',
                  })
                })
              }
            }
          })
          resolve(result)
        }
      }
      resolve([])
    })
  }
}
