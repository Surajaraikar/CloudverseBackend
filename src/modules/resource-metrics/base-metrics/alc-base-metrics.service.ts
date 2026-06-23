import { Integration } from '@prisma/client'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { Inject, Injectable, Logger } from '@nestjs/common'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { AlcClient } from '../../../utils/alc.utils'
import { IAlcCredential } from '@common/interfaces/alc/alc-credentials.interface'
import Cms20190101, * as $Cms20190101 from '@alicloud/cms20190101'
import * as $Util from '@alicloud/tea-util'
import { PrismaService } from '../../prisma/prisma.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import { BaseMetricsService } from './base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

enum AlcMetricNameEnum {
  CpuUtilizationMetrics = 'CPUUtilization',
  NetworkInMetrics = 'InternetIn',
  NetworkOutMetrics = 'InternetOut',
  DiskReadOpsMetrics = 'DiskReadIOPS',
  DiskWriteOpsMetrics = 'DiskWriteIOPS',
  DiskReadBytesMetrics = 'DiskReadBPS',
  DiskWriteBytesMetrics = 'DiskWriteBPS',
  MemoryUsageMetrics = 'memory_usedutilization',

  //Those Metrics dont in CMS library
  RIUtilizationMetrics = 'RIUtilizationMetrics',
  RICoverageMetrics = 'RICoverageMetrics',
  VolumeReadBytesMetrics = 'disk_readbytes',
  VolumeWriteBytesMetrics = 'disk_writebytes',
  LoadBalancerPublicTrafficIn = 'TrafficRXNew',
  LoadBalancerPublicTrafficOut = 'TrafficTXNew',

  // OSS
  AlcOSSUserStorageUltilizationMetrics = 'MeteringStorageUtilization',
  AlcOSSUserInternetTXMetrics = 'MeteringInternetTX',
  AlcOSSUserInternetInboundMetrics = 'UserInternetRecv',
  AlcOSSUserInternetOutboundMetrics = 'UserInternetSend',
  AlcOSSBucketStorageUltilizationMetrics = 'MeteringStorageUtilization',
  AlcOSSBucketInternetOutboundMetrics = 'InternetSend',
}

enum AlcMetricType {
  CpuUtilizationMetrics = 'CPU_UTILIZATION',
  NetworkInMetrics = 'NETWORK_IN',
  NetworkOutMetrics = 'NETWORK_OUT',
  DiskReadOpsMetrics = 'DISK_READ_OPS',
  DiskWriteOpsMetrics = 'DISK_WRITE_OPS',
  DiskReadBytesMetrics = 'DISK_READ_BYTES',
  DiskWriteBytesMetrics = 'DISK_WRITE_BYTES',
  VolumeReadBytesMetrics = 'VOLUME_READ_BYTES',
  VolumeWriteBytesMetrics = 'VOLUME_WRITE_BYTES',
  MemoryUsageMetrics = 'MEMORY_USAGE',
  RIUtilizationMetrics = 'RI_UTILIZATION',
  RICoverageMetrics = 'RI_COVERAGE',
  LoadBalancerPublicTrafficIn = 'LOAD_BALANCER_PUBLIC_TRAFFIC_IN',
  LoadBalancerPublicTrafficOut = 'LOAD_BALANCER_PUBLIC_TRAFFIC_OUT',
  AlcOSSUserStorageUltilizationMetrics = 'STORAGE_ALC_OSS_USER_STORAGE_UTILIZATION',
  AlcOSSUserInternetTXMetrics = 'STORAGE_ALC_OSS_USER_INTERNET_TX',
  AlcOSSUserInternetInboundMetrics = 'STORAGE_ALC_OSS_USER_INTERNET_INBOUND',
  AlcOSSUserInternetOutboundMetrics = 'STORAGE_ALC_OSS_USER_INTERNET_OUTBOUND',
  AlcOSSBucketStorageUltilizationMetrics = 'STORAGE_ALC_OSS_BUCKET_STORAGE_UTILIZATION',
  AlcOSSBucketInternetOutboundMetrics = 'STORAGE_ALC_OSS_BUCKET_INTERNET_OUTBOUND',
}

export enum AlcMetricNameSpaceEnum {
  //ESC
  ESC = 'acs_ecs_dashboard',
  CLOUD_BOX = 'acs_cloudbox',
  AUTO_SCALING = 'acs_ess_dashboard',
  FUNCTION_COMPUTE = 'acs_fc',
  DEDICATED_HOST = 'acs_ddh',
  SERVERLESS_WORKFLOW = 'acs_fnf',
  SERVERLESS_APP_ENGINE = 'acs_serverless',
  EDS = 'acs_gws',
  //OSS
  OSS = 'acs_oss_dashboard',
  //LB
  SLB = 'acs_slb_dashboard',
  NLB = 'acs_nlb',
}

@Injectable()
export class AlcBaseMetricsService
  extends BaseMetricsService
  implements ResourceMetricsInterface
{
  logger = new Logger(AlcBaseMetricsService.name)
  runtime: $Util.RuntimeOptions
  metricName: string
  namespace: string
  @Inject()
  prisma: PrismaService

  constructor(
    metricName: string,
    namespace: string,
    securityService: SecurityService,
  ) {
    super(securityService)
    this.metricName = metricName
    this.namespace = namespace
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 60000,
    })
  }

  get cloudMetricName(): AlcMetricNameEnum {
    return AlcMetricNameEnum[this.metricName]
  }

  get performanceMetricType(): PerformanceMetricsTypeEnum {
    return PerformanceMetricsTypeEnum[AlcMetricType[this.metricName]]
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options: SyncPerformanceMetricsOptionsDto = {
      granularity: RecommendationChartGranularityEnum.HOURLY,
    },
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const data = await this.getMetricData(integration, options)
    return await this.transform(jobInfoId, data)
  }

  async getMetricData(integration: Integration, options) {
    const { credentials } = integration
    return await this.getByRegion(
      credentials as CipherData,
      {
        endpoint: 'metrics.cn-hangzhou.aliyuncs.com',
        regionId: 'cn-hangzhou',
      },
      options,
    )
  }

  async getByRegion(
    credentials: CipherData,
    params: any,
    options: SyncPerformanceMetricsOptionsDto,
  ) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    const { regionId, endpoint } = params
    decryptedCredentials.endpoint = endpoint
    const client = new AlcClient(decryptedCredentials).CMSInstance()
    const [start, end, period] =
      this.buildParamsGetMetricStatisticsCommandInput(options)
    const requestInput = {
      regionId,
      metricName: this.cloudMetricName,
      namespace: this.namespace,
      period: period,
      startTime: start.valueOf(),
      endTime: end.valueOf(),
      ...(await this.extraParamsInput(decryptedCredentials)),
    }
    const describeRequest = new $Cms20190101.DescribeMetricListRequest(
      requestInput,
    )

    return await this.getMetrics(client, describeRequest, [])
  }

  extraParamsInput(decryptedCredentials?: any) {
    return {}
  }

  async getMetrics(
    client: Cms20190101,
    describeRequest: $Cms20190101.DescribeMetricListRequest,
    results: any[],
  ): Promise<any[]> {
    const data = await client.describeMetricListWithOptions(
      describeRequest,
      this.runtime,
    )
    const metric = JSON.parse(data.body.datapoints) as any[]

    results = [...results, ...metric]
    const { nextToken } = data.body
    if (nextToken) {
      describeRequest.nextToken = nextToken
      return await this.getMetrics(client, describeRequest, results)
    }

    return results
  }

  getUnit() {
    switch (this.performanceMetricType) {
      case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
      case PerformanceMetricsTypeEnum.MEMORY_USAGE:
      case PerformanceMetricsTypeEnum.RI_UTILIZATION:
      case PerformanceMetricsTypeEnum.RI_COVERAGE:
        return 'percent'

      // case PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_INBOUND:
      // case PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_OUTBOUND:
      case PerformanceMetricsTypeEnum.NETWORK_IN:
      case PerformanceMetricsTypeEnum.NETWORK_OUT:
      case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
      case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
      case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
      case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
      case PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_STORAGE_UTILIZATION:
      case PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_TX:
      case PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_BUCKET_STORAGE_UTILIZATION:
      case PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_BUCKET_INTERNET_OUTBOUND:
        return 'byte'

      case PerformanceMetricsTypeEnum.DISK_READ_OPS:
      case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
        return 'count'
      default:
        return 'n/a'
    }
  }

  async transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    if (rawData.length) {
      const assetRegion = await this.mapAssetRegion(rawData)
      const result = rawData.map((data) => {
        const regionId = assetRegion[data.instanceId]?.regionId
        return {
          type: this.performanceMetricType,
          regionId: regionId,
          cloudId: data.instanceId,
          datetime: new Date(data.timestamp),
          avgValue: data.Average,
          minValue: data.Minimum,
          maxValue: data.Maximum,
          unit: this.getUnit(),
          jobInfoId,
        }
      })
      return result
    }
    return []
  }

  async mapAssetRegion(rawData: any[]) {
    const instanceIds = {}
    for (const data of rawData) {
      if (!instanceIds[data.instanceId]) {
        instanceIds[data.instanceId] = {}
      }
    }

    const resourceData = await this.prisma.resourceData.groupBy({
      by: ['cloudId', 'regionId'],
      where: {
        jobInfo: {
          resourceType: {
            name: ResourceTypeEnum.CE_INSTANCE,
          },
        },
        cloudId: {
          in: Object.keys(instanceIds),
        },
      },
    })

    if (resourceData.length) {
      resourceData.forEach((region) => {
        if (instanceIds[region.cloudId]) {
          instanceIds[region.cloudId] = region
        }
      })
    }

    return instanceIds
  }
}
