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
import { BYTE_PER_GIGABYTE } from '@common/constants/threshold.constant'

@Injectable()
export class RedshiftIoThroughputUtilizationMetricsService extends BaseMetricsService {
  protected logger = new Logger(
    RedshiftIoThroughputUtilizationMetricsService.name,
  )
  protected readonly dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([
      PerformanceMetricsTypeEnum.REDSHIFT_READ_THROUGHPUT_METRIC,
      PerformanceMetricsTypeEnum.REDSHIFT_WRITE_THROUGHPUT_METRIC,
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
        type: ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_IO_THROUGHPUT_UTILIZATION,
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

    const instanceTypes = Array.from(
      new Set(
        instances.map((i) => (i.variant as any)?.NodeType).filter(Boolean),
      ),
    )

    const redshiftInstanceTypeConfigurations =
      await this.prisma.instanceTypeMapping.findMany({
        where: {
          name: { in: instanceTypes },
        },
        distinct: ['name'],
      })

    const instanceTypeMap = redshiftInstanceTypeConfigurations.reduce(
      (acc, curr) => {
        acc[curr.name] = (curr.variant as any)?.IOGBPerSecond
        return acc
      },
      {},
    )

    const instanceMap = new Map(
      instances.map((i) => [
        i.cloudId,
        { ...i, IOGBPerSecond: instanceTypeMap[(i.variant as any)?.NodeType] },
      ]),
    )

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = []
    const dataWarehouseRows: any[] = []

    for (const tuple of Object.values(groupedMetrics)) {
      if (tuple.length < 2) continue

      const instance = instanceMap.get(tuple[0].cloudId)
      if (!instance) continue

      const readThroughputValue = tuple[0].avgValue
      const writeThroughputValue = tuple[1].avgValue
      const throughputUtilization =
        ((readThroughputValue + writeThroughputValue) /
          (instance.IOGBPerSecond * BYTE_PER_GIGABYTE)) *
        100

      observations.push({
        value: throughputUtilization,
        unit: Unit.percent,
        datetime: tuple[0]?.datetime,
        resourceDataId: instance.id,
        thresholdResourceId: thresholdResource.id,
        cloudId: tuple[0].cloudId,
      })
      dataWarehouseRows.push({
        cloudId: tuple[0].cloudId,
        datetime: tuple[0].datetime,
        redshift_io_throughput_utilization: throughputUtilization,
      })
    }

    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'redshift_io_throughput_utilization',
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
