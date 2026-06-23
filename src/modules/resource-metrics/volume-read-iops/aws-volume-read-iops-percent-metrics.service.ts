import { Injectable } from '@nestjs/common'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

@Injectable()
export class AwsVolumeReadIOPSPercentMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.VOLUME_READ_IOPS_PERCENT,
      AWS_NAMESPACE.EBS,
      redisService,
      securityService,
    )
  }

  getMetricUnit() {
    return 'Count'
  }

  transform(
    jobInfoId: number,
    rawData: any[],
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
              const { Iops } = item.variant as any
              const capacityIOPS = Iops
              capacityMapping[item.cloudId] = +capacityIOPS
            }
          }

          const dataTransform = []
          rawData.forEach((data) => {
            const capacity = capacityMapping[data.cloudId]
            if (capacity || capacity === 0) {
              let minUsagePercent = 0
              let maxUsagePercent = 0
              let agvUsagePercent = 0
              if (capacity) {
                minUsagePercent = (data.Minimum / capacity) * 100
                maxUsagePercent = (data.Maximum / capacity) * 100
                agvUsagePercent = (data.Average / capacity) * 100
              }

              const option = {
                type: PerformanceMetricsTypeEnum.VOLUME_READ_IOPS_PERCENT,
                regionId: data.Region,
                cloudId: data.cloudId,
                datetime: new Date(data.Timestamp),
                avgValue: agvUsagePercent,
                minValue: minUsagePercent,
                maxValue: maxUsagePercent,
                totalValue: 0,
                unit: 'Percent',
                jobInfoId,
              }
              dataTransform.push(option)
            }
          })

          resolve(dataTransform)
        }
      }

      resolve([])
    })
  }
}
