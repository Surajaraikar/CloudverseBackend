import { stringify } from 'querystring'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { HuaweiUtils } from '@utils/huawei.utils'
import { HttpUtils } from '../../../utils'
import { Logger, Injectable } from '@nestjs/common'
import { BaseMetricsService } from '@modules/resource-metrics/base-metrics/base-metrics.service'
import { SecurityService } from '../../security/security.service'

export enum HuaweiMetricName {
  // ECS Metrics
  CpuUtilizationMetrics = 'cpu_util',
  MemoryUsageMetrics = 'mem_usedPercent',
  DiskUtilizationMetrics = 'disk_util_inband',
  NetworkInMetrics = 'network_incoming_bytes_aggregate_rate',
  NetworkOutMetrics = 'network_outgoing_bytes_aggregate_rate',
  DiskReadBytesMetrics = 'disk_read_bytes_rate',
  DiskWriteBytesMetrics = 'disk_write_bytes_rate',
  DiskReadOpsMetrics = 'disk_read_requests_rate',
  DiskWriteOpsMetrics = 'disk_write_requests_rate',

  // EVS
  VolumeReadBytesMetrics = 'disk_device_read_bytes_rate',
  VolumeWriteBytesMetrics = 'disk_device_write_bytes_rate',
  VolumeReadOpsMetrics = 'disk_device_read_requests_rate',
  VolumeWriteOpsMetrics = 'disk_device_write_requests_rate',

  // OBS

  // EFS

  // RDS
}

export enum HuaweiNameSpace {
  ECS = 'SYS.ECS',
  OS_ECS = 'AGT.ECS',
  EVS = 'SYS.EVS',
  OBS = 'SYS.OBS',
  SFS = 'SYS.SFS',
  EFS = 'SYS.EFS',
  VPC = 'SYS.VPC',
  ELB = 'SYS.ELB',
  NAT = 'SYS.NAT',
  VPN = 'SYS.EFS',
  CLOUD_CONNECT = 'SYS.CC',
  RDS = 'SYS.RDS',
}

enum HuaweiMetricType {
  CpuUtilizationMetrics = 'CPU_UTILIZATION',
  NetworkInMetrics = 'NETWORK_IN',
  NetworkOutMetrics = 'NETWORK_OUT',
  DiskReadOpsMetrics = 'DISK_READ_OPS',
  DiskWriteOpsMetrics = 'DISK_WRITE_OPS',
  DiskReadBytesMetrics = 'DISK_READ_BYTES',
  DiskWriteBytesMetrics = 'DISK_WRITE_BYTES',
  MemoryUsageMetrics = 'MEMORY_USAGE',
  VolumeReadBytesMetrics = 'VOLUME_READ_BYTES',
  VolumeWriteBytesMetrics = 'VOLUME_WRITE_BYTES',
}

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class HuaweiBaseMetricsService
  extends BaseMetricsService
  implements ResourceMetricsInterface
{
  private readonly metricName: string
  private readonly namespace: string
  private readonly aggregate: string

  constructor(
    metricName: string,
    namespace: string,
    protected readonly securityService: SecurityService,
    aggregate?: string,
  ) {
    super(securityService)
    this.metricName = metricName
    this.namespace = namespace
    this.aggregate = aggregate || 'average'
  }

  private get cloudMetricName(): HuaweiMetricName {
    return HuaweiMetricName[this.metricName]
  }

  private get performanceMetricType(): PerformanceMetricsTypeEnum {
    return PerformanceMetricsTypeEnum[HuaweiMetricType[this.metricName]]
  }

  /**
   * Get the appropriate CES (Cloud Eye Service) domain based on cloud instance
   */
  private getCesDomain(cloudInstance: string): string {
    const domains = {
      [HuaweiCloudInstance.INTERNATIONAL]: 'myhuaweicloud.com',
      [HuaweiCloudInstance.CHINA]: 'myhuaweicloud.com',
      [HuaweiCloudInstance.EUROPE]: 'myhuaweicloud.eu',
    }

    return domains[cloudInstance] || domains[HuaweiCloudInstance.INTERNATIONAL]
  }

  async fetchAll(
    jobInfoId: number,
    integration,
    options?: SyncPerformanceMetricsOptionsDto,
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const { credentials, regionProjects, cloudInstance } =
      await this.getCredentials(integration)
    const cesDomain = this.getCesDomain(cloudInstance)
    const results = []

    for (const region of regionProjects) {
      const metricsRequest = `https://ces.${region.name}.${cesDomain}/V1.0/${region.id}/metrics?namespace=${this.namespace}&metric_name=${this.cloudMetricName}`
      const signer = new HuaweiUtils.HuaweiSign(
        credentials.accessKey,
        credentials.secretKey,
      )
      const signedRequest = signer.makeAndSign('GET', metricsRequest)
      try {
        const metricsResponse = await HttpUtils.getJson(
          metricsRequest,
          {},
          signedRequest.headers,
        )
        for (const metric of metricsResponse?.metrics || []) {
          const [start, end, period] =
            this.buildParamsGetMetricStatisticsCommandInput(options)

          const params = {
            namespace: this.namespace,
            metric_name: this.cloudMetricName,
            'dim.0': `${metric.dimensions[0].name},${metric.dimensions[0].value}`,
            from: start.valueOf(),
            to: end.valueOf(),
            period,
            filter: this.aggregate,
          }
          const query = stringify(params, '&', '=', {
            encodeURIComponent: (str) => str,
          })
          const metricUrl = `https://ces.${region.name}.${cesDomain}/V1.0/${region.id}/metric-data?${query}`
          const signedMetric = signer.makeAndSign('GET', metricUrl)

          try {
            const { datapoints } = await HttpUtils.getJson(
              metricUrl,
              {},
              signedMetric.headers,
            )
            for (const data of datapoints) {
              results.push({
                InstanceId: metric.dimensions[0].value,
                Region: region.name,
                ...data,
              })
            }
          } catch (e) {
            Logger.warn(e)
            continue
          }
        }
      } catch (err) {
        Logger.warn(err)
        continue
      }
    }
    return this.transform(jobInfoId, results)
  }

  async getCredentials(integration): Promise<any> {
    const {
      credentials,
      variant: { regionProjects, cloudInstance },
    } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    return {
      credentials: decryptedCredentials,
      regionProjects,
      cloudInstance: cloudInstance || HuaweiCloudInstance.INTERNATIONAL,
    }
  }

  transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    return Promise.resolve(
      rawData.map((data) => ({
        type: this.performanceMetricType,
        regionId: data.Region,
        cloudId: data.InstanceId,
        datetime: new Date(data.timestamp),
        avgValue: data.average,
        unit: data.unit,
        jobInfoId,
      })),
    )
  }
}
