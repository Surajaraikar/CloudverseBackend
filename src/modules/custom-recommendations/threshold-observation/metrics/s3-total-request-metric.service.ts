import _ from 'lodash'
import { Injectable, Logger } from '@nestjs/common'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdObservationCreateDataInterface } from '@modules/custom-recommendations/interfaces/ThresholdObservationData.interface'
import {
  CloudProvider,
  Integration,
  PerformanceMetricsTypeEnum,
  ResourceMetricsDaily,
} from '@prisma/client'
import { BaseMetricsService } from '../../base/base-metrics.service'
import { Unit } from '@common/enums/metric-unit.enum'
import { Prisma } from '@prisma/client'
import { DataWarehouseService } from '@modules/data-warehouse/data-warehouse.service'
import { SECONDS_IN_DAY } from '@common/constants/threshold.constant'

@Injectable()
export class S3TotalRequestMetricsService extends BaseMetricsService {
  protected logger = new Logger(S3TotalRequestMetricsService.name)
  protected dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([
      PerformanceMetricsTypeEnum.STORAGE_S3_GET_REQUEST,
      PerformanceMetricsTypeEnum.STORAGE_S3_PUT_REQUEST,
    ])
    this.dataWarehouse = dataWarehouse
  }

  async getMetrics(
    integration: Integration,
    whereClause: Prisma.ResourceMetricsDailyWhereInput,
  ): Promise<ResourceMetricsDaily[]> {
    let metricTypes
    switch (integration.provider) {
      case CloudProvider.AWS:
        metricTypes = [
          PerformanceMetricsTypeEnum.STORAGE_S3_GET_REQUEST,
          PerformanceMetricsTypeEnum.STORAGE_S3_PUT_REQUEST,
        ]
        break
      case CloudProvider.AZURE:
        metricTypes = [
          PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_TRANSACTIONS_METRIC,
        ]
        break
      case CloudProvider.GCP:
        metricTypes = [
          PerformanceMetricsTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC,
        ]
        break
      default:
        return []
    }

    whereClause.type = { in: metricTypes }

    try {
      const listMetricRaw = await this.prisma.resourceMetricsDaily.findMany({
        where: whereClause,
        include: {
          jobInfo: true,
        },
      })
      return listMetricRaw
    } catch (error) {
      this.logger.warn(error)
      return null
    }
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.S3_TOTAL_REQUEST,
      },
    })

    const cloudIds = metrics.map((metric) => metric.cloudId)
    const instances = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        cloudId: { in: cloudIds },
        jobInfo: {
          integrationId: integration.id,
        },
      },
    })

    const instanceMap = new Map(
      instances.map((instance) => [instance.cloudId, instance]),
    )

    let observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = []

    switch (provider) {
      case CloudProvider.AWS: {
        const groupedMetrics = _.groupBy(metrics, (x) => x.cloudId)

        for (const tuple of Object.values(groupedMetrics)) {
          if (tuple.length < 2) continue

          const instance = instanceMap.get(tuple[0].cloudId)
          if (!instance) continue

          const s3GetRequestValue = tuple[0].totalValue
          const s3PutRequestValue = tuple[1].totalValue
          const totalRequestValue = s3GetRequestValue + s3PutRequestValue

          observations.push({
            value: totalRequestValue,
            unit: Unit.count,
            datetime: tuple[0]?.datetime,
            resourceDataId: instance.id,
            thresholdResourceId: thresholdResource.id,
            cloudId: tuple[0].cloudId,
          })
        }
        break
      }
      case CloudProvider.AZURE: {
        observations = metrics
          .map((metric) => {
            const instance = instanceMap.get(metric.cloudId)
            if (!instance) {
              this.logger.warn(
                `No matching instance found for cloudId: ${metric.cloudId}`,
              )
              return null
            }
            return {
              value: metric.totalValue,
              unit: Unit.count,
              datetime: metric.datetime,
              resourceDataId: instance.id,
              thresholdResourceId: thresholdResource.id,
              cloudId: metric.cloudId,
            }
          })
          .filter(Boolean)
        break
      }
      case CloudProvider.GCP: {
        observations = metrics
          .map((metric) => {
            const instance = instanceMap.get(metric.cloudId)
            if (!instance) {
              this.logger.warn(
                `No matching instance found for cloudId: ${metric.cloudId}`,
              )
              return null
            }
            return {
              value: metric.avgValue * SECONDS_IN_DAY,
              unit: Unit.count,
              datetime: metric.datetime,
              resourceDataId: instance.id,
              thresholdResourceId: thresholdResource.id,
              cloudId: metric.cloudId,
            }
          })
          .filter(Boolean)
        break
      }
    }

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      blob_storage_total_request: item.value,
    }))
    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'blob_storage_total_request',
    )

    const thresholdObservationData: ThresholdObservationCreateDataInterface[] =
      observations.map((item) => ({
        value: item.value,
        unit: item.unit,
        datetime: item.datetime,
        resourceDataId: item.resourceDataId,
        thresholdResourceId: item.thresholdResourceId,
      }))
    return thresholdObservationData
  }
}
