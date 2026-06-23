import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'

import { Injectable } from '@nestjs/common'

import { SecurityService } from '../../security/security.service'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'

@Injectable()
export class DynamoDBUsageWriteCapacityMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.DYNAMO_DB_USAGE_WRITE_CAPACITY_METRICS,
      AWS_NAMESPACE.DYNAMODB,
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
                  name: ResourceTypeEnum.DB_DYNAMODB_TABLE,
                },
              },
            },
          })

        if (resourcesData) {
          const capacityMapping = {}

          for (const item of resourcesData) {
            if (!capacityMapping[item.cloudId]) {
              const { ProvisionedThroughput } = item.variant as any
              const writeCapacity = ProvisionedThroughput?.WriteCapacityUnits
              if (writeCapacity) {
                capacityMapping[item.cloudId] = +writeCapacity
              }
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
