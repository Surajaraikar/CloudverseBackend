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
export class ComputeNetworkTrafficMetricsService extends BaseMetricsService {
  protected logger = new Logger(ComputeNetworkTrafficMetricsService.name)
  protected readonly dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([
      PerformanceMetricsTypeEnum.NETWORK_IN,
      PerformanceMetricsTypeEnum.NETWORK_OUT,
    ])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    if (
      ![CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP].includes(
        provider,
      )
    ) {
      return []
    }
    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.COMPUTE_NETWORK,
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

      const networkInValue = tuple[0].avgValue
      const networkOutValue = tuple[1].avgValue
      const averageNetworkValue = Math.round(
        (networkInValue + networkOutValue) / 2,
      )
      observations.push({
        value: averageNetworkValue,
        unit: Unit.byte,
        datetime: tuple[0]?.datetime,
        resourceDataId: instance.id,
        thresholdResourceId: thresholdResource.id,
        cloudId: tuple[0].cloudId,
      })
      dataWarehouseRows.push({
        cloudId: tuple[0].cloudId,
        datetime: tuple[0].datetime,
        compute_network: averageNetworkValue,
      })
    }
    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'compute_network',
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
