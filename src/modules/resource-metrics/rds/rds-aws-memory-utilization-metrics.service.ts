import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'

import { Injectable } from '@nestjs/common'

import { SecurityService } from '../../security/security.service'
import UnitConvertUtils from '@utils/unit-convert.utils'
import { CloudProvider } from '@prisma/client'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'

@Injectable()
export class RDSAWSMemoryUtilizationMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC,
      AWS_NAMESPACE.RDS,
      redisService,
      securityService,
    )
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
                  name: ResourceTypeEnum.DB_RDS_INSTANCE,
                },
              },
            },
          })

        if (resourcesData) {
          const instanceTypeMapping = {}

          for (const item of resourcesData) {
            if (!instanceTypeMapping[item.cloudId]) {
              const { DBInstanceClass } = item.variant as any
              const instanceClassSplit = DBInstanceClass.split('.')
              instanceClassSplit.shift()
              const instanceClass = instanceClassSplit.join('.')
              const instanceType =
                await this.prisma.instanceTypeMapping.findFirst({
                  where: {
                    provider: CloudProvider.AWS,
                    name: instanceClass,
                  },
                })
              if (instanceType) {
                instanceTypeMapping[item.cloudId] = instanceType
              }
            }
          }

          const dataTransform = []
          rawData.forEach((data) => {
            const instanceType = instanceTypeMapping[data.cloudId]
            if (instanceType) {
              const capacityRamGB = instanceType.memory
              const minFreeableGB = UnitConvertUtils.digitalUnitConvert(
                data.Minimum,
                {
                  from: 'B',
                  to: 'GB',
                },
              )
              const maxFreeableGB = UnitConvertUtils.digitalUnitConvert(
                data.Maximum,
                {
                  from: 'B',
                  to: 'GB',
                },
              )

              const minUsageGB = capacityRamGB - minFreeableGB
              const maxUsageGB = capacityRamGB - maxFreeableGB

              const minUsagePercent = (minUsageGB / capacityRamGB) * 100
              const maxUsagePercent = (maxUsageGB / capacityRamGB) * 100
              const agvUsagePercent = (minUsagePercent + maxUsagePercent) / 2

              const option = {
                type: this.performanceMetricType,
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
