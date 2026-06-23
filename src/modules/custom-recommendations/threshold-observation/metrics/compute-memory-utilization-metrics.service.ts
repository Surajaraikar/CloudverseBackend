import { Injectable, Logger } from '@nestjs/common'
import { Unit } from '@common/enums/metric-unit.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { AzureVirtualMachine } from '@modules/cloud-resources/ce/instances/azure/azure.service'
import { GcpCeInstanceInterface } from '@modules/cloud-resources/ce/instances/gcp/gcp.service'
import { ThresholdObservationCreateDataInterface } from '@modules/custom-recommendations/interfaces/ThresholdObservationData.interface'
import {
  CloudProvider,
  Integration,
  ResourceMetricsDaily,
  PerformanceMetricsTypeEnum,
} from '@prisma/client'
import ResourceMetricUtils from '@utils/resource-metric.utils'
import UnitConvertUtils from '@utils/unit-convert.utils'
import { BaseMetricsService } from '../../base/base-metrics.service'
import { DataWarehouseService } from '@modules/data-warehouse/data-warehouse.service'
@Injectable()
export class ComputeMemoryUsageMetricsService extends BaseMetricsService {
  protected logger = new Logger(ComputeMemoryUsageMetricsService.name)
  protected readonly dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([PerformanceMetricsTypeEnum.MEMORY_USAGE])
    this.dataWarehouse = dataWarehouse
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    const provider = integration.provider
    if (
      ![CloudProvider.AWS, CloudProvider.GCP, CloudProvider.AZURE].includes(
        provider,
      )
    ) {
      return []
    }

    const thresholdResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.COMPUTE_MEMORY_UTILIZATION,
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

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = metrics
      .map((metric) => {
        const instance = instanceMap.get(metric.cloudId)
        if (!instance) {
          this.logger.warn(
            `No matching instance found for cloudId: ${metric.cloudId}`,
          )
          return null
        }
        switch (provider) {
          case CloudProvider.AZURE:
            {
              const memoryInMB = (
                instance.variant as unknown as AzureVirtualMachine
              ).vmHardwareInfo?.memoryInMB

              metric.avgValue = memoryInMB
                ? ResourceMetricUtils.convertToPercent(
                    metric.avgValue,
                    UnitConvertUtils.digitalUnitConvert(memoryInMB, {
                      from: 'MB',
                      to: 'B',
                    }),
                  )
                : 0
            }
            break
          case CloudProvider.GCP:
            {
              const memoryMb = (instance.variant as GcpCeInstanceInterface)
                ?.cvtMachineTypeInfo?.memoryMb

              metric.avgValue = memoryMb
                ? ResourceMetricUtils.convertToPercent(
                    metric.avgValue,
                    UnitConvertUtils.digitalUnitConvert(memoryMb, {
                      from: 'MB',
                      to: 'B',
                    }),
                  )
                : 0
            }
            break
        }
        return {
          value: metric.avgValue,
          unit: Unit.percent,
          thresholdResourceId: thresholdResource.id,
          resourceDataId: instance.id,
          datetime: metric.datetime,
          cloudId: metric.cloudId,
        }
      })
      .filter(Boolean)

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      compute_memory_utilization: item.value,
    }))
    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'compute_memory_utilization',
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
