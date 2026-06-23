import { MetricsListResponse, MonitorClient } from '@azure/arm-monitor'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { AzureUtils } from '../../../utils'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { BaseMetricsService } from './base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'
import { AzureVirtualMachine } from '@modules/cloud-resources/ce/instances/azure/azure.service'
import UnitConvertUtils from '@utils/unit-convert.utils'
import { PERIOD_ENUM } from './base-metrics.service'
import moment from 'moment'
import { VALID_NAMESPACES } from '@common/constants/metrics-namespace.constants'

const SECONDS_IN_A_DAY = 86400

export const PERIOD_MAPPING = {
  [PERIOD_ENUM.HOURLY]: 'PT1H',
  [PERIOD_ENUM.DAILY]: 'P1D',
  [PERIOD_ENUM.WEEKLY]: 'P1W',
  [PERIOD_ENUM.MONTHLY]: 'P1M',
}

// Define which resources to fetch metrics for
const RESOURCES_HAVE_METRICS = {
  [AZURE_METRIC_NAMES.PERCENTAGE_CPU]: [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS,
  ],
  [AZURE_METRIC_NAMES.NETWORK_IN_TOTAL]: [ResourceTypeEnum.CE_INSTANCE],
  [AZURE_METRIC_NAMES.NETWORK_OUT_TOTAL]: [ResourceTypeEnum.CE_INSTANCE],
  [AZURE_METRIC_NAMES.DISK_READ_BYTES]: [ResourceTypeEnum.CE_INSTANCE],
  [AZURE_METRIC_NAMES.DISK_WRITE_BYTES]: [ResourceTypeEnum.CE_INSTANCE],
  [AZURE_METRIC_NAMES.DISK_READ_OPS]: [ResourceTypeEnum.CE_INSTANCE],
  [AZURE_METRIC_NAMES.DISK_WRITE_OPS]: [ResourceTypeEnum.CE_INSTANCE],
  [AZURE_METRIC_NAMES.AVAILABLE_MEMORY_BYTES]: [ResourceTypeEnum.CE_INSTANCE],

  // microsoft.compute/disks
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_READ_BYTES]: [ResourceTypeEnum.CE_VOLUME],
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_BYTES]: [ResourceTypeEnum.CE_VOLUME],
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_READ_IOPS]: [ResourceTypeEnum.CE_VOLUME],
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_IOPS]: [ResourceTypeEnum.CE_VOLUME],
  [AZURE_METRIC_NAMES.DISK_USED_PERCENT]: [ResourceTypeEnum.CE_VOLUME],
  [AZURE_METRIC_NAMES.DISK_THROUGHPUT]: [ResourceTypeEnum.CE_VOLUME],

  // LB
  [AZURE_METRIC_NAMES.LOAD_BALANCER_BYTE_COUNT]: [
    ResourceTypeEnum.CE_LOAD_BALANCER,
  ],
  [AZURE_METRIC_NAMES.LOAD_BALANCER_SNAT_CONNECTION_COUNT]: [
    ResourceTypeEnum.CE_LOAD_BALANCER,
  ],

  //azure app services

  [AZURE_METRIC_NAMES.AZURE_APP_SERVICE_CPU_PERCENTAGE]: [
    ResourceTypeEnum.MICROSOFT_WEB_SERVERFARMS,
  ],
  [AZURE_METRIC_NAMES.AZURE_APP_SERVICE_MEMORY_PERCENTAGE]: [
    ResourceTypeEnum.MICROSOFT_WEB_SERVERFARMS,
  ],

  // Account Storage
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_USED_CAPACITY]: [
    ResourceTypeEnum.STORAGE_OBJECT,
  ],
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_TRANSACTIONS]: [
    ResourceTypeEnum.STORAGE_OBJECT,
  ],
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_INGRESS]: [
    ResourceTypeEnum.STORAGE_OBJECT,
  ],
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_EGRESS]: [
    ResourceTypeEnum.STORAGE_OBJECT,
  ],
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_SUCCESS_SERVER_LATENCY]: [
    ResourceTypeEnum.STORAGE_OBJECT,
  ],
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_SUCCESS_E2E_LATENCY]: [
    ResourceTypeEnum.STORAGE_OBJECT,
  ],
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_AVAILABILITY]: [
    ResourceTypeEnum.STORAGE_OBJECT,
  ],

  // Blob Storage
  [AZURE_METRIC_NAMES.STORAGE_BLOB_CAPACITY]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_COUNT]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_CONTAINER_COUNT]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_INDEX_CAP]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_TRANSACTIONS]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_INGRESS]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_EGRESS]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_SUCCESS_SERVER_LATENCY]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_SUCCESS_E2E_LATENCY]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],
  [AZURE_METRIC_NAMES.STORAGE_BLOB_AVAILABILITY]: [
    ResourceTypeEnum.STORAGE_BLOB_SERVICE,
  ],

  // RDS
  [AZURE_METRIC_NAMES.RDS_CPU_UTILIZATION]: [
    ResourceTypeEnum.DB_MYSQL,
    ResourceTypeEnum.DB_MARIADB,
    ResourceTypeEnum.DB_SQL,
    ResourceTypeEnum.DB_POSTGRESQL,
  ],
  [AZURE_METRIC_NAMES.RDS_DATABASE_CONNECTION]: [
    ResourceTypeEnum.DB_MYSQL,
    ResourceTypeEnum.DB_MARIADB,
    ResourceTypeEnum.DB_SQL,
    ResourceTypeEnum.DB_POSTGRESQL,
  ],
  [AZURE_METRIC_NAMES.RDS_MEMORY_UTILIZATION]: [
    ResourceTypeEnum.DB_MYSQL,
    ResourceTypeEnum.DB_MARIADB,
    ResourceTypeEnum.DB_SQL,
    ResourceTypeEnum.DB_POSTGRESQL,
  ],
  [AZURE_METRIC_NAMES.RDS_NETWORK_EGRESS]: [
    ResourceTypeEnum.DB_MYSQL,
    ResourceTypeEnum.DB_MARIADB,
    ResourceTypeEnum.DB_SQL,
    ResourceTypeEnum.DB_POSTGRESQL,
  ],
  [AZURE_METRIC_NAMES.RDS_NETWORK_INGRESS]: [
    ResourceTypeEnum.DB_MYSQL,
    ResourceTypeEnum.DB_MARIADB,
    ResourceTypeEnum.DB_SQL,
    ResourceTypeEnum.DB_POSTGRESQL,
  ],
  [AZURE_METRIC_NAMES.RDS_READ_CONSUMPTION]: [
    ResourceTypeEnum.DB_MYSQL,
    ResourceTypeEnum.DB_MARIADB,
    ResourceTypeEnum.DB_SQL,
    ResourceTypeEnum.DB_POSTGRESQL,
  ],
  [AZURE_METRIC_NAMES.RDS_WRITE_CONSUMPTION]: [
    ResourceTypeEnum.DB_MYSQL,
    ResourceTypeEnum.DB_MARIADB,
    ResourceTypeEnum.DB_SQL,
    ResourceTypeEnum.DB_POSTGRESQL,
  ],

  // K8S
  [AZURE_METRIC_NAMES.K8S_NODE_CPU_UTILIZATION]: [
    ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
  ],
  [AZURE_METRIC_NAMES.K8S_NODE_MEMORY_UTILIZATION]: [
    ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
  ],

  // Azure SQL Database
  [AZURE_METRIC_NAMES.AZURE_SQL_CPU_PERCENT]: [
    ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
  ],
  [AZURE_METRIC_NAMES.AZURE_SQL_PHYSICAL_DATA_READ_PERCENT]: [
    ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
  ],
  [AZURE_METRIC_NAMES.AZURE_SQL_LOG_WRITE_PERCENT]: [
    ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
  ],
  [AZURE_METRIC_NAMES.AZURE_SQL_CONNECTION_SUCCESSFUL]: [
    ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
  ],
  [AZURE_METRIC_NAMES.AZURE_SQL_SESSIONS_COUNT]: [
    ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
  ],
  [AZURE_METRIC_NAMES.AZURE_SQL_MEMORY_USAGE_PERCENT]: [
    ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
  ],
}

export const METRIC_VALUE_FIELD_MAPPING = {
  [AZURE_METRIC_NAMES.PERCENTAGE_CPU]: 'average',
  [AZURE_METRIC_NAMES.NETWORK_IN_TOTAL]: 'total',
  [AZURE_METRIC_NAMES.NETWORK_OUT_TOTAL]: 'total',
  [AZURE_METRIC_NAMES.DISK_READ_BYTES]: 'total',
  [AZURE_METRIC_NAMES.DISK_WRITE_BYTES]: 'total',
  [AZURE_METRIC_NAMES.DISK_READ_OPS]: 'average',
  [AZURE_METRIC_NAMES.DISK_WRITE_OPS]: 'average',
  [AZURE_METRIC_NAMES.AVAILABLE_MEMORY_BYTES]: 'average',

  //azure app services
  [AZURE_METRIC_NAMES.AZURE_APP_SERVICE_CPU_PERCENTAGE]: 'average',
  [AZURE_METRIC_NAMES.AZURE_APP_SERVICE_MEMORY_PERCENTAGE]: 'average',

  // microsoft.compute/disks
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_READ_BYTES]: 'average',
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_BYTES]: 'average',
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_READ_IOPS]: 'average',
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_IOPS]: 'average',
  [AZURE_METRIC_NAMES.DISK_USED_PERCENT]: 'average',
  [AZURE_METRIC_NAMES.DISK_THROUGHPUT]: 'average',

  // LB
  [AZURE_METRIC_NAMES.LOAD_BALANCER_BYTE_COUNT]: 'total',
  [AZURE_METRIC_NAMES.LOAD_BALANCER_SNAT_CONNECTION_COUNT]: 'average',

  // Account Storage
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_USED_CAPACITY]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_TRANSACTIONS]: 'total',
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_INGRESS]: 'total',
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_EGRESS]: 'total',
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_SUCCESS_SERVER_LATENCY]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_SUCCESS_E2E_LATENCY]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_AVAILABILITY]: 'average',

  // Blob Service
  [AZURE_METRIC_NAMES.STORAGE_BLOB_CAPACITY]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_COUNT]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_CONTAINER_COUNT]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_INDEX_CAP]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_TRANSACTIONS]: 'total',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_INGRESS]: 'total',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_EGRESS]: 'total',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_SUCCESS_SERVER_LATENCY]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_SUCCESS_E2E_LATENCY]: 'average',
  [AZURE_METRIC_NAMES.STORAGE_BLOB_AVAILABILITY]: 'average',

  // RDS
  [AZURE_METRIC_NAMES.RDS_CPU_UTILIZATION]: 'average',
  [AZURE_METRIC_NAMES.RDS_DATABASE_CONNECTION]: 'total',
  [AZURE_METRIC_NAMES.RDS_MEMORY_UTILIZATION]: 'average',
  [AZURE_METRIC_NAMES.RDS_NETWORK_EGRESS]: 'total',
  [AZURE_METRIC_NAMES.RDS_NETWORK_INGRESS]: 'total',
  [AZURE_METRIC_NAMES.RDS_READ_CONSUMPTION]: 'average',
  [AZURE_METRIC_NAMES.RDS_WRITE_CONSUMPTION]: 'average',

  // Azure SQL Database
  [AZURE_METRIC_NAMES.AZURE_SQL_CPU_PERCENT]: 'average',
  [AZURE_METRIC_NAMES.AZURE_SQL_PHYSICAL_DATA_READ_PERCENT]: 'average',
  [AZURE_METRIC_NAMES.AZURE_SQL_LOG_WRITE_PERCENT]: 'average',
  [AZURE_METRIC_NAMES.AZURE_SQL_CONNECTION_SUCCESSFUL]: 'total',
  [AZURE_METRIC_NAMES.AZURE_SQL_SESSIONS_COUNT]: 'average',
  [AZURE_METRIC_NAMES.AZURE_SQL_MEMORY_USAGE_PERCENT]: 'average',

  // K8S
  [AZURE_METRIC_NAMES.K8S_NODE_CPU_UTILIZATION]: 'average',
  [AZURE_METRIC_NAMES.K8S_NODE_MEMORY_UTILIZATION]: 'average',
}

export const METRIC_TYPE_MAPPING = {
  [AZURE_METRIC_NAMES.PERCENTAGE_CPU]:
    PerformanceMetricsTypeEnum.CPU_UTILIZATION,
  [AZURE_METRIC_NAMES.NETWORK_IN_TOTAL]: PerformanceMetricsTypeEnum.NETWORK_IN,
  [AZURE_METRIC_NAMES.NETWORK_OUT_TOTAL]:
    PerformanceMetricsTypeEnum.NETWORK_OUT,
  [AZURE_METRIC_NAMES.DISK_READ_BYTES]:
    PerformanceMetricsTypeEnum.DISK_READ_BYTES,
  [AZURE_METRIC_NAMES.DISK_WRITE_BYTES]:
    PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
  [AZURE_METRIC_NAMES.DISK_READ_OPS]: PerformanceMetricsTypeEnum.DISK_READ_OPS,
  [AZURE_METRIC_NAMES.DISK_WRITE_OPS]:
    PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
  [AZURE_METRIC_NAMES.AVAILABLE_MEMORY_BYTES]:
    PerformanceMetricsTypeEnum.MEMORY_USAGE,

  // microsoft.compute/disks
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_READ_BYTES]:
    PerformanceMetricsTypeEnum.VOLUME_READ_BYTES,
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_BYTES]:
    PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES,
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_READ_IOPS]:
    PerformanceMetricsTypeEnum.VOLUME_READ_IOPS,
  [AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_IOPS]:
    PerformanceMetricsTypeEnum.VOLUME_WRITE_IOPS,

  // LB
  [AZURE_METRIC_NAMES.LOAD_BALANCER_BYTE_COUNT]:
    PerformanceMetricsTypeEnum.LOAD_BALANCER_AZURE_BYTE_COUNT_METRIC,
  [AZURE_METRIC_NAMES.LOAD_BALANCER_SNAT_CONNECTION_COUNT]:
    PerformanceMetricsTypeEnum.LOAD_BALANCER_AZURE_SNAT_CONNECTION_COUNT_METRIC,

  // Account Storage
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_USED_CAPACITY]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_USED_CAPACITY_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_TRANSACTIONS]:
    PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_TRANSACTIONS_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_INGRESS]:
    PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_INGRESS_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_EGRESS]:
    PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_EGRESS_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_SUCCESS_SERVER_LATENCY]:
    PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_SERVER_LATENCY_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_SUCCESS_E2E_LATENCY]:
    PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_E2E_LATENCY_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_ACCOUNT_AVAILABILITY]:
    PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_AVAILABILITY_METRIC,

  // Blob Service
  [AZURE_METRIC_NAMES.STORAGE_BLOB_CAPACITY]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_BLOB_CAPACITY_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_COUNT]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_BLOB_COUNT_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_CONTAINER_COUNT]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_CONTAINER_COUNT_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_INDEX_CAP]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_INDEX_CAP_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_TRANSACTIONS]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_TRANSACTIONS_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_INGRESS]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_INGRESS_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_EGRESS]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_EGRESS_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_AVAILABILITY]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_AVAILABILITY_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_SUCCESS_SERVER_LATENCY]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_SUCCESS_SERVER_LATENCY_METRIC,
  [AZURE_METRIC_NAMES.STORAGE_BLOB_SUCCESS_E2E_LATENCY]:
    PerformanceMetricsTypeEnum.AZURE_STORAGE_SUCCESS_E2E_LATENCY_METRIC,

  // RDS
  [AZURE_METRIC_NAMES.RDS_CPU_UTILIZATION]:
    PerformanceMetricsTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC,
  [AZURE_METRIC_NAMES.RDS_DATABASE_CONNECTION]:
    PerformanceMetricsTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC,
  [AZURE_METRIC_NAMES.RDS_MEMORY_UTILIZATION]:
    PerformanceMetricsTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC,
  [AZURE_METRIC_NAMES.RDS_NETWORK_EGRESS]:
    PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC,
  [AZURE_METRIC_NAMES.RDS_NETWORK_INGRESS]:
    PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC,
  [AZURE_METRIC_NAMES.RDS_READ_CONSUMPTION]:
    PerformanceMetricsTypeEnum.RDS_AWS_READ_IOPS_METRIC,
  [AZURE_METRIC_NAMES.RDS_WRITE_CONSUMPTION]:
    PerformanceMetricsTypeEnum.RDS_AWS_WRITE_IOPS_METRIC,

  // Azure SQL Database
  [AZURE_METRIC_NAMES.AZURE_SQL_CPU_PERCENT]:
    PerformanceMetricsTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC,
  [AZURE_METRIC_NAMES.AZURE_SQL_PHYSICAL_DATA_READ_PERCENT]:
    PerformanceMetricsTypeEnum.RDS_AWS_READ_IOPS_METRIC,
  [AZURE_METRIC_NAMES.AZURE_SQL_LOG_WRITE_PERCENT]:
    PerformanceMetricsTypeEnum.RDS_AWS_WRITE_IOPS_METRIC,
  [AZURE_METRIC_NAMES.AZURE_SQL_CONNECTION_SUCCESSFUL]:
    PerformanceMetricsTypeEnum.AZURE_SQL_DATABASE_CONNECTIONS_METRIC,
  [AZURE_METRIC_NAMES.AZURE_SQL_SESSIONS_COUNT]:
    PerformanceMetricsTypeEnum.AZURE_SQL_DATABASE_CONNECTIONS_METRIC,
  [AZURE_METRIC_NAMES.AZURE_SQL_MEMORY_USAGE_PERCENT]:
    PerformanceMetricsTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC,

  // K8S
  [AZURE_METRIC_NAMES.K8S_NODE_CPU_UTILIZATION]:
    PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC,
  [AZURE_METRIC_NAMES.K8S_NODE_MEMORY_UTILIZATION]:
    PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC,

  //Azure app services
  [AZURE_METRIC_NAMES.AZURE_APP_SERVICE_CPU_PERCENTAGE]:
    PerformanceMetricsTypeEnum.AZURE_APP_SERVICE_CPU_PERCENTAGE,

  [AZURE_METRIC_NAMES.AZURE_APP_SERVICE_MEMORY_PERCENTAGE]:
    PerformanceMetricsTypeEnum.AZURE_APP_SERVICE_MEMORY_PERCENTAGE,
}

@Injectable()
export class AzureBaseMetricsService
  extends BaseMetricsService
  implements ResourceMetricsInterface
{
  protected readonly logger: Logger = new Logger()
  protected readonly namespace: AZURE_METRIC_NAMES
  protected readonly aggregation: string

  constructor(
    protected prisma: PrismaService,
    namespace: AZURE_METRIC_NAMES,
    securityService: SecurityService,
    aggregation?: string,
  ) {
    super(securityService)
    this.namespace = namespace
    this.aggregation = aggregation
      ? aggregation
      : METRIC_VALUE_FIELD_MAPPING[namespace] || 'average'
  }

  getNamespaceValue() {
    const namespace = this.namespace
    // In case the namespace has a prefix, we need to remove it and only return the actual namespace

    if (VALID_NAMESPACES.includes(namespace)) {
      return namespace
    }
    if (namespace.indexOf('_') > -1) {
      return namespace.split('_').slice(1).join('_')
    }
    return namespace
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options?: SyncPerformanceMetricsOptionsDto,
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    const advisorClient = new MonitorClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      subscriptionId,
    )
    // Get list resource ids from the database
    const listResourceIds = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
            resourceType: {
              name: {
                in: this.getResourceTypeName(),
              },
            },
          },
          isDeleted: false,
        },
        select: {
          cloudId: true,
        },
      })

    if (!listResourceIds.length) {
      return []
    }

    const [start, end, period] =
      this.buildParamsGetMetricStatisticsCommandInput(options)

    const interval = PERIOD_MAPPING[period]

    const instancesMetrics = await this.fetchMetricsWithinDateRange(
      advisorClient,
      listResourceIds,
      moment.utc(start),
      moment.utc(end),
      interval,
    )

    const transformed = await this.transform(jobInfoId, instancesMetrics)

    // Specific data transformation / modification
    switch (this.namespace) {
      case AZURE_METRIC_NAMES.AVAILABLE_MEMORY_BYTES: {
        // ? Re-calculate metric value for metric type AVAILABLE_MEMORY_BYTES
        const metrics: ResourceMetricsDataCreateInterface[] = []
        for (const metric of transformed) {
          const instanceMetric = await this.calculateMemoryMetric(metric)
          metrics.push(instanceMetric)
        }
        return metrics
      }
      case AZURE_METRIC_NAMES.RDS_NETWORK_INGRESS:
      case AZURE_METRIC_NAMES.RDS_NETWORK_EGRESS: {
        const metrics: ResourceMetricsDataCreateInterface[] = []
        for (const metric of transformed) {
          metrics.push({
            ...metric,
            avgValue: metric.totalValue / SECONDS_IN_A_DAY,
          })
        }
        return metrics
      }
      default:
        return transformed
    }
  }

  private async fetchMetricsWithinDateRange(
    advisorClient: MonitorClient,
    resourceIds: { cloudId: string }[],
    startDate: moment.Moment,
    endDate: moment.Moment,
    interval: string,
  ): Promise<AzureMetricListDatumInterface[]> {
    this.logger.log(
      `resourceDataIds ${resourceIds.map((r) => r.cloudId).join(', ')}`,
    )

    const metrics: AzureMetricListDatumInterface[] = []
    const now =
      interval === 'PT1H'
        ? moment.utc().add(1, 'days').startOf('hour')
        : moment.utc().add(1, 'days').startOf('day')
    const ninetyDaysAgo =
      interval === 'PT1H'
        ? moment.utc().subtract(90, 'days').startOf('hour')
        : moment.utc().subtract(90, 'days').startOf('day')

    // Adjust start and end dates if they're outside the 90-day window
    const adjustedStartDate = moment.max(startDate, ninetyDaysAgo)
    const adjustedEndDate = moment.min(endDate, now)

    if (adjustedStartDate.isAfter(adjustedEndDate)) {
      this.logger.warn(
        'Start date is after end date after 90-day adjustment - AzureBaseMetricsService:fetchMetricsWithinDateRange',
        {
          originalStart: startDate.toISOString(),
          originalEnd: endDate.toISOString(),
          adjustedStart: adjustedStartDate.toISOString(),
          adjustedEnd: adjustedEndDate.toISOString(),
        },
      )
      return metrics // Return empty array if no valid date range
    }

    let currentStart = adjustedStartDate.clone()

    while (currentStart.isBefore(adjustedEndDate)) {
      this.logger.log(`🐞 currentStart: ${currentStart.toISOString()}`)
      this.logger.log(`🐞 adjustedEndDate: ${adjustedEndDate.toISOString()}`)
      const currentEnd = moment.min(
        currentStart.clone().add(30, 'days'),
        adjustedEndDate,
      )

      for (const resource of resourceIds) {
        try {
          const res = await advisorClient.metrics.list(resource.cloudId, {
            timespan: `${currentStart.toISOString()}/${currentEnd.toISOString()}`,
            interval,
            metricnames: this.getNamespaceValue(),
            aggregation: this.aggregation,
          })

          metrics.push({
            cloudId: resource.cloudId,
            ...res,
          })
        } catch (error) {
          this.logger.error('Error fetching metrics', {
            cloudId: resource.cloudId,
            start: currentStart.toISOString(),
            end: currentEnd.toISOString(),
            error: error.message,
          })
        }
      }

      currentStart = currentEnd.clone().add(1, 'day')
    }
    this.logger.log(
      `🐞 metrics: ${JSON.stringify(metrics.slice(0, 10), null, 2)}`,
    )
    return metrics
  }

  getResourceTypeName() {
    return RESOURCES_HAVE_METRICS[this.namespace]
  }

  getCredentials(integration: Integration): any {
    return {}
  }

  transform(
    jobInfoId: number,
    rawData: AzureMetricListDatumInterface[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const result: ResourceMetricsDataCreateInterface[] = []
    rawData.forEach((metric: AzureMetricListDatumInterface) => {
      if (!metric) return
      const { resourceregion, value, cloudId } = metric
      // Only fetch one metric per request so the array will always have one element
      const metricInfo = value[0]
      const { unit, timeseries } = metricInfo

      // We only collect the average value so the timeseries array will always have one element
      if (
        timeseries &&
        timeseries.length > 0 &&
        timeseries[0].data?.length > 0
      ) {
        timeseries[0].data.forEach((metricValue) => {
          const avgValue =
            METRIC_VALUE_FIELD_MAPPING[this.namespace] === 'average'
              ? metricValue['average'] ?? null
              : undefined
          const totalValue =
            METRIC_VALUE_FIELD_MAPPING[this.namespace] === 'total'
              ? metricValue['total'] ?? null
              : undefined

          const transformedItem = {
            jobInfoId,
            type: METRIC_TYPE_MAPPING[this.namespace],
            regionId: resourceregion || 'unknown',
            cloudId,
            datetime: new Date(metricValue.timeStamp),
            // TODO: check here, save when have data
            avgValue,
            totalValue,
            unit,
          }
          result.push(transformedItem)
        })
      } else {
        this.logger.warn(
          `🔍 Transform Debug - No timeseries data found for cloudId: ${cloudId}`,
        )
      }
    })

    return Promise.resolve(result)
  }

  private async calculateMemoryMetric(
    metric: ResourceMetricsDataCreateInterface,
  ): Promise<ResourceMetricsDataCreateInterface> {
    const instance = await this.prisma.resourceData.findFirst({
      where: {
        cloudId: metric.cloudId,
      },
    })

    const memoryInMB = (instance.variant as unknown as AzureVirtualMachine)
      .vmHardwareInfo?.memoryInMB

    if (memoryInMB) {
      const memoryInBytes = UnitConvertUtils.digitalUnitConvert(memoryInMB, {
        from: 'MB',
        to: 'B',
      })
      return {
        ...metric,
        avgValue:
          !!metric.avgValue || metric.avgValue === 0
            ? memoryInBytes - metric.avgValue
            : 0,
      }
    }

    return {
      ...metric,
      avgValue: 0,
    }
  }
}

// interface
export interface AzureMetricListDatumInterface extends MetricsListResponse {
  cloudId: string
}
