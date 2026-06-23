import moment from 'moment'
import { Integration } from '@prisma/client'
import { Inject, Injectable, Logger } from '@nestjs/common'
import { MetricServiceClient } from '@google-cloud/monitoring'
import { google } from '@google-cloud/monitoring/build/protos/protos'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { BaseMetricsService } from './base-metrics.service'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import Aligner = google.monitoring.v3.Aggregation.Aligner
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'
import { PrismaService } from '@modules/prisma/prisma.service'
import { GcpCeInstanceInterface } from '@modules/cloud-resources/ce/instances/gcp/gcp.service'
import { BYTE_PER_GIGABYTE } from '@common/constants/threshold.constant'
import _ from 'lodash'
const SECONDS_IN_A_DAY = 86400
//FIXME: This and resourcetype enums may not be consistent. Ex: CPU_UTILIZATION sure same as CPU_UTILIZATION?
// Reference:  https://cloud.google.com/monitoring/api/metrics_gcp#gcp-compute
export enum GCP_PERFORMANCE_METRICS_TYPE_URI_ENUM {
  CPU_UTILIZATION = 'compute.googleapis.com/instance/cpu/utilization',
  NETWORK_IN = 'compute.googleapis.com/instance/network/received_bytes_count',
  NETWORK_OUT = 'compute.googleapis.com/instance/network/sent_bytes_count',
  MEMORY_USAGE = 'compute.googleapis.com/instance/memory/balloon/ram_used',
  DISK_READ_BYTES = 'compute.googleapis.com/instance/disk/read_bytes_count',
  DISK_WRITE_BYTES = 'compute.googleapis.com/instance/disk/write_bytes_count',
  DISK_READ_OPS = 'compute.googleapis.com/instance/disk/read_ops_count',
  DISK_WRITE_OPS = 'compute.googleapis.com/instance/disk/write_ops_count',
  LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC = 'https/external/regional/request_bytes_count',
  LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC = 'https/external/regional/response_bytes_count',
  DISK_USED_PERCENT = 'agent.googleapis.com/disk/percent_used',
  DISK_THROUGHPUT = '',
  RDS_AWS_CPU_UTILIZATION_METRIC = 'cloudsql.googleapis.com/database/cpu/utilization',
  RDS_AWS_MEMORY_UTILIZATION_METRIC = 'cloudsql.googleapis.com/database/memory/utilization',
  RDS_AWS_NETWORK_RECEIVE_METRIC = 'cloudsql.googleapis.com/database/network/received_bytes_count',
  RDS_AWS_NETWORK_TRANSMIT_METRIC = 'cloudsql.googleapis.com/database/network/sent_bytes_count',
  // TODO: need to improve with any other database
  RDS_AWS_DATABASE_CONNECTIONS_METRIC = 'cloudsql.googleapis.com/database/mysql/connections_count',
  RDS_AWS_READ_IOPS_METRIC = 'cloudsql.googleapis.com/database/disk/read_ops_count',
  RDS_AWS_WRITE_IOPS_METRIC = 'cloudsql.googleapis.com/database/disk/write_ops_count',

  // K8S
  K8S_NODE_CPU_UTILIZATION_METRIC = 'kubernetes.io/node/cpu/core_usage_time',
  K8S_NODE_MEMORY_UTILIZATION_METRIC = 'kubernetes.io/node/memory/used_bytes',

  // GCP CLOUD STORAGE
  GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC = 'storage.googleapis.com/api/request_count',
}

export const METRIC_VALUE_FIELD_MAPPING = {
  [PerformanceMetricsTypeEnum.NETWORK_IN]: Aligner.ALIGN_SUM,
  [PerformanceMetricsTypeEnum.NETWORK_OUT]: Aligner.ALIGN_SUM,
  [PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC]:
    Aligner.ALIGN_SUM,
  [PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC]:
    Aligner.ALIGN_SUM,
  [PerformanceMetricsTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC]:
    Aligner.ALIGN_SUM,
}

@Injectable()
export class GcpBaseMetricsService
  extends BaseMetricsService
  implements ResourceMetricsInterface
{
  @Inject() protected prisma: PrismaService
  logger = new Logger(GcpBaseMetricsService.name)

  constructor(
    protected metricsType: PerformanceMetricsTypeEnum,
    protected readonly securityService: SecurityService,
    protected readonly aligner?: Aligner,
  ) {
    super(securityService)
    const alignerMapping =
      METRIC_VALUE_FIELD_MAPPING[this.metricsType] || Aligner.ALIGN_MEAN
    this.aligner = aligner || alignerMapping
  }

  buildProjectRecommenderParent(project: string) {
    return `projects/${project}`
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options: SyncPerformanceMetricsOptionsDto = {
      granularity: RecommendationChartGranularityEnum.HOURLY,
    },
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const { cloudIdentity: project, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new MetricServiceClient({
      credentials: decryptedCredentials as any,
    })

    const [start, end, period] =
      this.buildParamsGetMetricStatisticsCommandInput(options)
    const alignmentPeriod = period + 's'

    // Writes time series data
    const [result] = await client.listTimeSeries({
      interval: {
        startTime: {
          seconds: start.toDate().getTime() / 1000,
          nanos: 1,
        },
        endTime: {
          seconds: end.toDate().getTime() / 1000,
          nanos: 1,
        },
      },
      aggregation: {
        alignmentPeriod: {
          seconds: alignmentPeriod,
        },
        perSeriesAligner: this.aligner,
      },
      filter: `metric.type = "${
        GCP_PERFORMANCE_METRICS_TYPE_URI_ENUM[this.metricsType]
      }"`,
      name: this.buildProjectRecommenderParent(project),
    })

    const transformed = await this.transform(jobInfoId, result)
    switch (this.metricsType) {
      case PerformanceMetricsTypeEnum.MEMORY_USAGE: {
        const result: ResourceMetricsDataCreateInterface[] = []

        for (const metric of transformed) {
          const instanceMetric = await this.calculateMemoryMetric(metric)
          result.push(instanceMetric)
        }

        return result
      }

      case PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC: {
        const result = await this.combinedEvictableAndNonEvictableMemoryMetrics(
          transformed,
        )
        return result
      }

      default:
        return transformed
    }
  }

  async transform(
    jobInfoId: number,
    rawData: any[], //TODO: Define type for this
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    //FIXME: THE TYPES HERE ARE LOOSE
    const res = []

    // For Network metrics, we need to use the total value instead of the average value
    const shouldUseTotalValue = [
      PerformanceMetricsTypeEnum.NETWORK_IN,
      PerformanceMetricsTypeEnum.NETWORK_OUT,
      PerformanceMetricsTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC,
    ].includes(this.metricsType)

    let nodeIdNameMapping = null

    switch (this.metricsType) {
      case PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC:
      case PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC: {
        const metricNodes = rawData
          .map((data) => ({
            nodeName: data.resource?.labels?.node_name,
            clusterName: data.resource?.labels?.cluster_name,
          }))
          .filter((item) => !item.nodeName.includes('spot'))
        const nodes = await this.prisma.resourceData.findMany({
          where: {
            name: {
              in: metricNodes.map((node) => node.nodeName).filter(Boolean),
            },
            isDeleted: false,
          },
          select: {
            cloudId: true,
            name: true,
            variant: true,
          },
        })
        const machineTypes = Array.from(
          new Set(
            nodes.map(
              (node) =>
                (node.variant as any)?.labels?.['goog-k8s-node-pool-name'],
            ),
          ),
        )
        const instanceTypes = await this.prisma.instanceTypeMapping.findMany({
          where: {
            name: {
              in: machineTypes,
            },
            isDeleted: false,
          },
          select: {
            name: true,
            memory: true,
          },
        })

        const machineTypeMapping = machineTypes.reduce((acc, machineType) => {
          const instanceType = instanceTypes.find(
            (it) => it.name === machineType,
          )
          acc[machineType] = instanceType?.memory
          return acc
        }, {})

        nodeIdNameMapping = nodes.reduce((acc, node) => {
          acc[node.name] = {
            id: node.cloudId,
            memory:
              machineTypeMapping[
                (node.variant as any)?.labels?.['goog-k8s-node-pool-name']
              ],
          }
          return acc
        }, {})
        break
      }
    }

    const shouldTransformToPercentage =
      this.metricsType ===
        PerformanceMetricsTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC ||
      this.metricsType ===
        PerformanceMetricsTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC ||
      this.metricsType ===
        PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC

    const shouldTransformToBytesPerSecond =
      this.metricsType ===
        PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC ||
      this.metricsType ===
        PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC

    for (const data of rawData) {
      let cloudId = ''

      switch (this.metricsType) {
        case PerformanceMetricsTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC:
        case PerformanceMetricsTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC:
        case PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC:
        case PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC:
        case PerformanceMetricsTypeEnum.RDS_AWS_READ_IOPS_METRIC:
        case PerformanceMetricsTypeEnum.RDS_AWS_WRITE_IOPS_METRIC:
        case PerformanceMetricsTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC:
          cloudId = data.resource?.labels?.database_id
          break
        case PerformanceMetricsTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC:
          cloudId = data.resource?.labels?.bucket_name
          break
        case PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC:
        case PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC:
          break
        default:
          cloudId = data.resource?.labels?.instance_id
      }
      for (const point of data.points) {
        // https://cloud.google.com/sql/docs/mysql/admin-api/metrics
        // Current CPU utilization represented as a percentage of the reserved CPU that is currently in use. Values are typically numbers between 0.0 and 1.0 (but might exceed 1.0)
        // To sync with AWS and Azure, the data will be multiplied by 100.
        let avgValue = shouldTransformToPercentage
          ? point.value.doubleValue * 100
          : shouldTransformToBytesPerSecond
          ? Number(point.value.int64Value) / SECONDS_IN_A_DAY
          : point.value.doubleValue

        let regionId = ''
        switch (this.metricsType) {
          case PerformanceMetricsTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC:
            regionId = data.resource.labels.location
            break
          case PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC:
          case PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC:
            regionId =
              data.resource.labels.location
                ?.split('-')
                .slice(0, -1)
                .join('-') || ''
            break
          default:
            regionId =
              data.resource.labels.zone?.split('-').slice(0, -1).join('-') || ''
        }

        if (nodeIdNameMapping) {
          if (
            !nodeIdNameMapping[data.resource?.labels?.node_name] ||
            !nodeIdNameMapping[data.resource?.labels?.node_name]?.memory
          ) {
            continue
          }

          cloudId = nodeIdNameMapping[data.resource?.labels?.node_name]?.id
          if (
            this.metricsType ===
            PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC
          ) {
            avgValue =
              (avgValue /
                (nodeIdNameMapping[data.resource?.labels?.node_name]?.memory *
                  BYTE_PER_GIGABYTE)) *
              100
          }
        }

        res.push({
          jobInfoId,
          cloudId,
          regionId,
          type: this.metricsType,
          datetime: moment
            .unix(parseInt(point.interval.startTime.seconds))
            .toDate(),
          avgValue: shouldUseTotalValue ? null : avgValue,
          totalValue: shouldUseTotalValue
            ? Number(point.value.int64Value)
            : null,
          unit: this.getUnit(),
        })
      }
    }

    return Promise.resolve(res)
  }

  //  TODO check
  private getUnit() {
    switch (this.metricsType) {
      case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
      case PerformanceMetricsTypeEnum.DISK_USED_PERCENT:
      case PerformanceMetricsTypeEnum.DISK_THROUGHPUT:
      case PerformanceMetricsTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC:
      case PerformanceMetricsTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC:
      case PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC:
      case PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC:
        return 'percent'
      case PerformanceMetricsTypeEnum.NETWORK_IN:
      case PerformanceMetricsTypeEnum.NETWORK_OUT:
      case PerformanceMetricsTypeEnum.MEMORY_USAGE:
      case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
      case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC:
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC:
      case PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC:
      case PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC:
        return 'bytes'
      case PerformanceMetricsTypeEnum.DISK_READ_OPS:
      case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
        return 'operations'
      case PerformanceMetricsTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC:
      case PerformanceMetricsTypeEnum.RDS_AWS_READ_IOPS_METRIC:
      case PerformanceMetricsTypeEnum.RDS_AWS_WRITE_IOPS_METRIC:
      case PerformanceMetricsTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC:
        return 'count'
      default:
        return 'n/a'
    }
  }

  private async calculateMemoryMetric(
    metric: ResourceMetricsDataCreateInterface,
  ): Promise<ResourceMetricsDataCreateInterface> {
    const instance = await this.prisma.resourceData.findFirst({
      where: {
        cloudId: metric.cloudId,
      },
    })
    const memoryMb = (instance?.variant as GcpCeInstanceInterface)
      ?.cvtMachineTypeInfo?.memoryMb

    return memoryMb ? metric : { ...metric, avgValue: 0 }
  }

  private async combinedEvictableAndNonEvictableMemoryMetrics(
    metrics: ResourceMetricsDataCreateInterface[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const res: ResourceMetricsDataCreateInterface[] = []
    const groupedMetrics = _.groupBy(
      metrics,
      (x) => `${x.cloudId}-${x.datetime}`,
    )
    for (const tuple of Object.values(groupedMetrics)) {
      if (tuple.length < 2) continue

      const evictableMemoryValue = tuple[0].avgValue
      const nonEvictableMemoryValue = tuple[1].avgValue
      const combined = evictableMemoryValue + nonEvictableMemoryValue

      res.push({
        ...tuple[0],
        avgValue: combined,
      })
    }
    return res
  }
}
