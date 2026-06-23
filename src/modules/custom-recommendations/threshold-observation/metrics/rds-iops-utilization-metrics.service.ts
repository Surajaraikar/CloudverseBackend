import _ from 'lodash'
import { Injectable, Logger } from '@nestjs/common'
import { Unit } from '@common/enums/metric-unit.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdObservationCreateDataInterface } from '@modules/custom-recommendations/interfaces/ThresholdObservationData.interface'
import {
  CloudProvider,
  Integration,
  ResourceMetricsDaily,
  PerformanceMetricsTypeEnum,
} from '@prisma/client'
import { BaseMetricsService } from '../../base/base-metrics.service'
import { DataWarehouseService } from '@modules/data-warehouse/data-warehouse.service'
import { ResourceData } from '@prisma/client'

@Injectable()
export class RDSIOPSUtilizationMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(RDSIOPSUtilizationMetricsService.name)
  protected readonly dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([
      PerformanceMetricsTypeEnum.RDS_AWS_READ_IOPS_METRIC,
      PerformanceMetricsTypeEnum.RDS_AWS_WRITE_IOPS_METRIC,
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
    
    // Get both idle and underutilized threshold resources
    const [idleThresholdResource, underutilizedThresholdResource] = await Promise.all([
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.RDS_IOPS_UTILIZATION,
        },
      }),
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.UNDERUTILIZED_RDS_IOPS_UTILIZATION,
        },
      }),
    ])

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
      if (
        !(instance?.variant as any)?.StorageType ||
        (instance?.variant as any)?.StorageType === 'aurora'
      )
        continue

      const readIopsValue = tuple[0].avgValue
      const writeIopsValue = tuple[1].avgValue
      const combinedIopsValue = readIopsValue + writeIopsValue
      const iopsUtilization =
        (combinedIopsValue / this.findProvisionedIops(instance)) * 100

      // Create observation for idle RDS (thresholdResourceId = 681)
      if (idleThresholdResource) {
        observations.push({
          value: iopsUtilization,
          unit: Unit.percent,
          datetime: tuple[0]?.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: idleThresholdResource.id,
          cloudId: tuple[0].cloudId,
        })
      }

      // Create observation for underutilized RDS (thresholdResourceId = 749)
      if (underutilizedThresholdResource) {
        observations.push({
          value: iopsUtilization,
          unit: Unit.percent,
          datetime: tuple[0]?.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: underutilizedThresholdResource.id,
          cloudId: tuple[0].cloudId,
        })
      }

      dataWarehouseRows.push({
        cloudId: tuple[0].cloudId,
        datetime: tuple[0].datetime,
        rds_iops_utilization: iopsUtilization,
      })
    }

    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'rds_iops_utilization',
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

  findProvisionedIops(instance: ResourceData): number {
    const storageType = (instance?.variant as any)?.StorageType
    switch (storageType) {
      case 'standard':
        return 200
      case 'io1':
      case 'io2':
      case 'gp3':
        return Number((instance?.variant as any)?.Iops)
      case 'gp2':
        return 3 * Number((instance?.variant as any)?.AllocatedStorage)
      default:
        return 1
    }
  }
}
