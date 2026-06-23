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
@Injectable()
export class RDSCpuUtilizationMetricsService extends BaseMetricsService {
  protected readonly logger = new Logger(RDSCpuUtilizationMetricsService.name)
  protected readonly dataWarehouse: DataWarehouseService
  constructor(dataWarehouse: DataWarehouseService) {
    super([PerformanceMetricsTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC])
    this.dataWarehouse = dataWarehouse
  }
  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    this.logger.log(`[RDS CPU] Processing ${metrics.length} metrics for integration ${integration.id} (${integration.provider})`)
    
    const provider = integration.provider

    if (
      ![CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP].includes(
        provider,
      )
    ) {
      this.logger.warn(`[RDS CPU] Provider ${provider} not supported`)
      return []
    }
    
    // Get both idle and underutilized threshold resources
    const [idleThresholdResource, underutilizedThresholdResource] = await Promise.all([
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.RDS_CPU_UTILIZATION,
        },
      }),
      this.prisma.thresholdResource.findFirst({
        where: {
          type: ThresholdResourceEnum.UNDERUTILIZED_RDS_CPU_UTILIZATION,
        },
      }),
    ])

    this.logger.log(`[RDS CPU] Threshold resources found: idle=${!!idleThresholdResource} (${idleThresholdResource?.id}), underutilized=${!!underutilizedThresholdResource} (${underutilizedThresholdResource?.id})`)

    const cloudIds = metrics.map((metric) => metric.cloudId)
    const instances = await this.prisma.resourceData.findMany({
      where: {
        isDeleted: false,
        ...(provider === CloudProvider.GCP ? {} : { cloudId: { in: cloudIds } }),
        jobInfo: {
          integrationId: integration.id,
        },
      },
      ...(provider === CloudProvider.GCP && {
        select: {
          id: true,
          name: true,
          cloudId: true,
          jobInfo: {
            select: {
              integration: {
                select: {
                  cloudIdentity: true,
                },
              },
            },
          },
        },
      }),
    })

    const instanceMap = new Map<string, any>()
    if (provider === CloudProvider.GCP) {
      instances.forEach((instance) => {
        // For GCP - use constructed cloudId format
        const metricCloudId = `${instance.jobInfo.integration.cloudIdentity}:${instance.name}`
        instanceMap.set(metricCloudId, instance)
      })
    }
    else if (provider === CloudProvider.AWS || provider === CloudProvider.AZURE) {
    
      instances.forEach((instance) => {
        instanceMap.set(instance.cloudId, instance)
      })
    }
    else {
      this.logger.warn(`[RDS CPU] Provider ${provider} not supported`)
      return []
    }

    const observations: (ThresholdObservationCreateDataInterface & {
      cloudId: string
    })[] = []

    // Create observations for both idle and underutilized threshold resources
    for (const metric of metrics) {
      const instance = instanceMap.get(metric.cloudId)
      if (!instance) {
        this.logger.warn(
          `No matching instance found for cloudId: ${metric.cloudId}`,
        )
        continue
      }

      // Create observation for idle RDS (thresholdResourceId = 17)
      if (idleThresholdResource) {
        observations.push({
          value: metric.avgValue,
          unit: Unit.percent,
          datetime: metric.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: idleThresholdResource.id,
          cloudId: metric.cloudId,
        })
      }

      // Create observation for underutilized RDS (thresholdResourceId = 747)
      if (underutilizedThresholdResource) {
        observations.push({
          value: metric.avgValue,
          unit: Unit.percent,
          datetime: metric.datetime,
          resourceDataId: instance.id,
          thresholdResourceId: underutilizedThresholdResource.id,
          cloudId: metric.cloudId,
        })
      }
    }

    const dataWarehouseRows = observations.map((item) => ({
      cloudId: item.cloudId,
      datetime: item.datetime,
      rds_cpu_utilization: item.value,
    }))
    await this.syncToDataWarehouse(
      this.dataWarehouse,
      dataWarehouseRows,
      'rds_cpu_utilization',
    )
    const thresholdObservationData: ThresholdObservationCreateDataInterface[] =
      observations.map((item) => ({
        value: item.value,
        unit: item.unit,
        datetime: item.datetime,
        resourceDataId: item.resourceDataId,
        thresholdResourceId: item.thresholdResourceId,
      }))
    
    this.logger.log(`[RDS CPU] Created ${thresholdObservationData.length} threshold observations`)
    return thresholdObservationData
  }
}
