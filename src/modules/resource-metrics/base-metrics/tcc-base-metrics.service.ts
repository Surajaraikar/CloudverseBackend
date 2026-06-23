import moment from 'moment'
import { Injectable, Logger } from '@nestjs/common'
import * as tencentmonitor from 'tencentcloud-sdk-nodejs-monitor'
import { Dimension } from 'tencentcloud-sdk-nodejs-monitor/tencentcloud/services/monitor/v20180724/monitor_models'
import {
  Credential as ICredential,
  ClientConfig as IClientConfig,
} from 'tencentcloud-sdk-nodejs/tencentcloud/common/interface'
import {
  JobInfo,
  Integration,
  ResourceData,
  ResourceType,
} from '@prisma/client'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { BaseMetricsService } from '@modules/resource-metrics/base-metrics/base-metrics.service'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SyncPerformanceMetricsOptionsDto } from '@modules/resource-metrics/dto/sync-peformance-metrics-options.dto'
import { TccCeLoadBalancerInterface } from '@common/interfaces/tencent/tcc-ce-load-balancer.interface'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

const MonitorClient = tencentmonitor.monitor.v20180724.Client

enum UtilizationEnum {
  CPU_UTILIZATION = 'CPUUsage',
  //TODO: Network In and Out should include Lan?
  NETWORK_IN = 'WanIntraffic',
  NETWORK_OUT = 'WanOuttraffic',
  MEMORY_USAGE = 'MemUsage',
  DISK_READ_BYTES = 'DiskReadTraffic',
  DISK_WRITE_BYTES = 'DiskWriteTraffic',
  DISK_READ_OPS = 'DiskReadIops',
  DISK_WRITE_OPS = 'DiskWriteIops',
  VOLUME_READ_BYTES = 'DiskReadTraffic',
  VOLUME_WRITE_BYTES = 'DiskWriteTraffic',
  LOAD_BALANCER_PUBLIC_TRAFFIC_IN = 'ClientAccIntraffic',
  LOAD_BALANCER_PUBLIC_TRAFFIC_OUT = 'ClientAccOuttraffic',
}

enum TccMetricsNamespaceEnum {
  CPU_UTILIZATION = 'QCE/CVM',
  NETWORK_IN = 'QCE/CVM',
  NETWORK_OUT = 'QCE/CVM',
  MEMORY_USAGE = 'QCE/CVM',
  DISK_READ_BYTES = 'QCE/BLOCK_STORAGE',
  DISK_WRITE_BYTES = 'QCE/BLOCK_STORAGE',
  DISK_READ_OPS = 'QCE/BLOCK_STORAGE',
  DISK_WRITE_OPS = 'QCE/BLOCK_STORAGE',
  VOLUME_READ_BYTES = 'QCE/BLOCK_STORAGE',
  VOLUME_WRITE_BYTES = 'QCE/BLOCK_STORAGE',
  LOAD_BALANCER_PUBLIC_TRAFFIC_IN = 'QCE/LB_PUBLIC',
  LOAD_BALANCER_PUBLIC_TRAFFIC_OUT = 'QCE/LB_PUBLIC',
}

enum DimensionKeyEnum {
  CPU_UTILIZATION = 'InstanceId',
  DISK_READ_BYTES = 'diskId',
  DISK_WRITE_BYTES = 'diskId',
  DISK_READ_OPS = 'diskId',
  DISK_WRITE_OPS = 'diskId',
  NETWORK_IN = 'InstanceId',
  NETWORK_OUT = 'InstanceId',
  MEMORY_USAGE = 'InstanceId',
  VOLUME_READ_BYTES = 'diskId',
  VOLUME_WRITE_BYTES = 'diskId',
  LOAD_BALANCER_PUBLIC_TRAFFIC_IN = 'vip',
  LOAD_BALANCER_PUBLIC_TRAFFIC_OUT = 'vip',
}

const ResourceTypeMetricsTypeMap: { [key: string]: any[] } = {
  CPU_UTILIZATION: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  DISK_READ_BYTES: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  DISK_WRITE_BYTES: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  DISK_READ_OPS: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  DISK_WRITE_OPS: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  NETWORK_IN: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  NETWORK_OUT: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  MEMORY_USAGE: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ResourceTypeEnum.CE_SPOT_INSTANCE,
  ],
  VOLUME_READ_BYTES: [ResourceTypeEnum.CE_VOLUME],
  VOLUME_WRITE_BYTES: [ResourceTypeEnum.CE_VOLUME],
  LOAD_BALANCER_PUBLIC_TRAFFIC_IN: [ResourceTypeEnum.CE_LOAD_BALANCER],
  LOAD_BALANCER_PUBLIC_TRAFFIC_OUT: [ResourceTypeEnum.CE_LOAD_BALANCER],
}

@Injectable()
export class TccBaseMetricsService
  extends BaseMetricsService
  implements ResourceMetricsInterface
{
  private logger = new Logger(this.constructor.name)

  constructor(
    private metricsType: PerformanceMetricsTypeEnum,
    protected readonly securityService: SecurityService,
  ) {
    super(securityService)
  }

  async getBaseClientConfig(
    credentials: CipherData,
    region = '',
  ): Promise<IClientConfig> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as ICredential
    return {
      // Tencent Cloud authentication information
      credential: decryptedCredentials,
      // Product region
      region,
      // Optional instance configuration
      profile: {
        signMethod: 'HmacSHA256', // Signature algorithm
        httpProfile: {
          reqMethod: 'POST', // Request method
        },
      },
    }
  }

  //  TODO check
  private getUnit() {
    switch (this.metricsType) {
      case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
        return '%'
      case PerformanceMetricsTypeEnum.NETWORK_IN:
      case PerformanceMetricsTypeEnum.NETWORK_OUT:
        return 'Mbps'
      case PerformanceMetricsTypeEnum.MEMORY_USAGE:
        return '%'
      case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
      case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
      case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
      case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
        return 'KB/s'
      case PerformanceMetricsTypeEnum.DISK_READ_OPS:
      case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
        return 'operations'
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
        return 'MB'
      default:
        return 'n/a'
    }
  }

  buildDimension(
    resource: ResourceData & {
      jobInfo: JobInfo & { resourceType: ResourceType }
    },
  ): Dimension | Array<Dimension> {
    switch (this.metricsType) {
      case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
      case PerformanceMetricsTypeEnum.MEMORY_USAGE:
      case PerformanceMetricsTypeEnum.NETWORK_OUT:
      case PerformanceMetricsTypeEnum.NETWORK_IN:
        return {
          Name: DimensionKeyEnum[this.metricsType],
          Value: resource.cloudId,
        }
      case PerformanceMetricsTypeEnum.DISK_READ_BYTES: {
        const variant = resource.variant as any
        return {
          Name: DimensionKeyEnum[this.metricsType],
          Value: variant.SystemDisk.DiskId,
        }
      }
      case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
      case PerformanceMetricsTypeEnum.DISK_READ_OPS:
      case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
      case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
      case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
        return {
          Name: DimensionKeyEnum[this.metricsType],
          Value: resource.cloudId,
        }
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT: {
        return (
          (
            resource.variant as unknown as TccCeLoadBalancerInterface
          )?.LoadBalancerVips?.map((vip) => ({
            Name: DimensionKeyEnum[this.metricsType],
            Value: vip,
          })) ?? []
        )
      }

      default:
        return {
          Name: DimensionKeyEnum[this.metricsType],
          Value: resource.cloudId,
        }
    }
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options?: SyncPerformanceMetricsOptionsDto,
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const resources = options.resources as (ResourceData & {
      jobInfo: JobInfo & { resourceType: ResourceType }
    })[]
    const [start, end, period] =
      this.buildParamsGetMetricStatisticsCommandInput(options)

    const res: ResourceMetricsDataCreateInterface[] = []
    for (const resource of resources) {
      if (
        ResourceTypeMetricsTypeMap[this.metricsType].includes(
          resource.jobInfo.resourceType.name,
        )
      )
        try {
          // TODO: loop region first, save number of clients creaated
          const client = new MonitorClient(
            await this.getBaseClientConfig(
              integration.credentials as CipherData,
              resource.regionId,
            ),
          )
          const dimensionsData = this.buildDimension(resource)
          const response = await client.GetMonitorData({
            Instances: [
              {
                Dimensions: Array.isArray(dimensionsData)
                  ? dimensionsData
                  : [dimensionsData],
              },
            ],
            MetricName: UtilizationEnum[this.metricsType],
            Namespace: TccMetricsNamespaceEnum[this.metricsType],
            StartTime: start.format(),
            EndTime: end.format(),
            Period: period,
          })
          const dataPoint = response.DataPoints?.[0]
          for (let i = 0; i < dataPoint.Timestamps.length; i++) {
            res.push({
              avgValue: dataPoint.Values[i],
              datetime: moment(dataPoint.Timestamps[i] * 1000).toDate(),
              cloudId: resource.cloudId,
              type: this.metricsType,
              unit: this.getUnit(),
              jobInfoId,
              regionId: resource.regionId,
            })
          }
        } catch (e) {
          this.logger.warn(
            `Error getting TCC metrics. InstanceId: ${
              resource.cloudId
            }, regionId: ${resource.regionId}, ${this.metricsType}->${
              UtilizationEnum[this.metricsType]
            }. ${e}`,
          )
        }
    }
    return res
  }

  transform(
    jobInfoId: number,
    rawData: any[],
    ...args: any[]
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    return null
  }
}
