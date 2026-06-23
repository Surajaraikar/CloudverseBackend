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
import { DataWarehouseService } from '@modules/data-warehouse/data-warehouse.service'
@Injectable()
export class ElasticacheNetworkTrafficMetricsService extends BaseMetricsService {
  protected logger = new Logger(ElasticacheNetworkTrafficMetricsService.name)
  protected readonly dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([
      PerformanceMetricsTypeEnum.ELASTICACHE_NETWORK_IN_METRIC,
      PerformanceMetricsTypeEnum.ELASTICACHE_NETWORK_OUT_METRIC,
    ])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    if (![CloudProvider.AWS].includes(provider)) {
      return []
    }
    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_NETWORK_TRAFFIC,
      },
    })

    const groupedMetrics = _.groupBy(
      metrics,
      (x) => `${x.cloudId}-${x.datetime}`,
    )
    const cloudIds = [...new Set(metrics.map((m) => m.cloudId))]

    const instances = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        cloudId: { in: cloudIds },
        jobInfo: { integrationId: integration.id },
      },
    })

    const instanceMap = new Map(instances.map((i) => [i.cloudId, i]))

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = []
    const dataWarehouseRows: any[] = []

    for (const tuple of Object.values(groupedMetrics)) {
      if (tuple.length < 2) continue

      const instance = instanceMap.get(tuple[0].cloudId)
      if (!instance) continue

      const networkInPerSecondValue = tuple[0].avgValue
      const networkOutPerSecondValue = tuple[1].avgValue
      const combinedNetworkPerSecondValue = Math.round(
        networkInPerSecondValue + networkOutPerSecondValue,
      )
      observations.push({
        value: combinedNetworkPerSecondValue,
        unit: Unit.byteSecond,
        datetime: tuple[0]?.datetime,
        resourceDataId: instance.id,
        thresholdResourceId: thresholdResource.id,
        cloudId: tuple[0].cloudId,
      })
      dataWarehouseRows.push({
        cloudId: tuple[0].cloudId,
        datetime: tuple[0].datetime,
        elasticache_network_traffic: combinedNetworkPerSecondValue,
      })
    }

    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'elasticache_network_traffic',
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
