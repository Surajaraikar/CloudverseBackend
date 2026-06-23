import { Integration } from '@prisma/client'
import {
  CloudWatchClient,
  ListMetricsCommand,
  ListMetricsCommandOutput,
  GetMetricStatisticsCommand,
  GetMetricStatisticsCommandInput,
} from '@aws-sdk/client-cloudwatch'
import { Inject, Injectable, Logger } from '@nestjs/common'
import {
  Region,
  EC2Client,
  DescribeRegionsCommand,
  DescribeRegionsCommandOutput,
} from '@aws-sdk/client-ec2'

import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

import { BaseMetricsService } from './base-metrics.service'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { SecurityService } from '@modules/security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'
import UnitConvertUtils from '@utils/unit-convert.utils'
import { Unit } from '@common/enums/metric-unit.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import { DURATION } from '@common/constants/time.constant'
import { CloudProvider } from '@prisma/client'
import {
  ECS_RESOURCE_TYPE_ID,
  REDSHIFT_RESOURCE_TYPE_ID,
  OPENSEARCH_RESOURCE_TYPE_ID,
} from '@common/constants/threshold.constant'

export enum AwsMetricNameEnum {
  // EC2 Metrics
  CpuUtilizationMetrics = 'CPUUtilization',
  CPUSurplusCreditBalanceMetrics = 'CPUSurplusCreditBalance',
  CPUSurplusCreditsChargedMetrics = 'CPUSurplusCreditsCharged',
  NetworkInMetrics = 'NetworkIn',
  NetworkOutMetrics = 'NetworkOut',
  MemoryUsageMetrics = 'mem_used_percent',
  NetworkPacketsOutMetrics = 'NetworkPacketsOut',
  NetworkPacketsInMetrics = 'NetworkPacketsIn',
  DiskReadOpsMetrics = 'DiskReadOps',
  DiskWriteOpsMetrics = 'DiskWriteOps',
  DiskReadBytesMetrics = 'DiskReadBytes',
  DiskWriteBytesMetrics = 'DiskWriteBytes',
  CPUCreditUsageMetrics = 'CPUCreditUsage',
  CPUCreditBalanceMetrics = 'CPUCreditBalance',
  StatusCheckFailedMetrics = 'StatusCheckFailed',
  StatusCheckFailed_SystemMetrics = 'StatusCheckFailed_System',
  StatusCheckFailed_InstanceMetrics = 'StatusCheckFailed_Instance',
  MetadataNoTokenMetrics = 'MetadataNoToken',

  // EBS Metrics
  VolumeReadBytesMetrics = 'VolumeReadBytes',
  VolumeWriteBytesMetrics = 'VolumeWriteBytes',
  VolumeReadIOPSMetrics = 'VolumeReadOps',
  VolumeWriteIOPSMetrics = 'VolumeWriteOps',
  VolumeReadIOPSPercentMetrics = 'VolumeReadOps',
  VolumeWriteIOPPercentMetrics = 'VolumeWriteOps',
  DiskThroughputMetrics = 'VolumeThroughputPercentage',

  // S3 Bucket
  BucketNumberOfObjectMetrics = 'NumberOfObjects',
  BucketS3SizeByteMetrics = 'BucketSizeBytes',
  BucketS3GetRequestMetrics = 'GetRequests',
  BucketS3PutRequestMetrics = 'PutRequests',

  // DynamoDb
  DynamoDBSuccessfulRequestLatencyMetrics = 'SuccessfulRequestLatency',
  DynamoDBConsumedReadCapacityUnitsMetrics = 'ConsumedReadCapacityUnits',
  DynamoDBConsumedWriteCapacityUnitsMetrics = 'ConsumedWriteCapacityUnits',
  DynamoDBReadThrottleEventsMetrics = 'ReadThrottleEvents',
  DynamoDBWriteThrottleEventsMetrics = 'WriteThrottleEvents',
  DynamoDBUsageReadCapacityMetrics = 'ConsumedReadCapacityUnits',
  DynamoDBUsageWriteCapacityMetrics = 'ConsumedWriteCapacityUnits',

  // CloudFront Distribution
  // ? Reference: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/programming-cloudwatch-metrics.html?#cloudfront-metrics-distribution-values
  CdnAwsCloudFrontDistributionRequestMetric = 'Requests',
  CdnAwsCloudFrontDistributionBytesUploadedMetric = 'BytesUploaded',
  CdnAwsCloudFrontDistributionBytesDownloadedMetric = 'BytesDownloaded',
  CdnAwsCloudFrontDistribution4xxErrorRateMetric = '4xxErrorRate',
  CdnAwsCloudFrontDistribution5xxErrorRateMetric = '5xxErrorRate',
  CdnAwsCloudFrontDistributionTotalErrorRateMetric = 'TotalErrorRate',

  //LB
  LoadBalancerApplicationAwsProcessedBytesMetric = 'ProcessedBytes',
  LoadBalancerApplicationAwsRequestCountMetric = 'RequestCount',
  LoadBalancerNetworkAwsProcessedBytesMetric = 'ProcessedBytes',
  LoadBalancerGatewayAwsProcessedBytesMetric = 'ProcessedBytes',

  //RDS
  RDSAWSCpuUtilizationMetrics = 'CPUUtilization',
  RDSAWSMemoryUtilizationMetrics = 'FreeableMemory',
  RDSAWSFreeableMemoryMetrics = 'FreeableMemory',
  RDSAWSNetworkReceiveMetrics = 'NetworkReceiveThroughput',
  RDSAWSNetworkTransmitMetrics = 'NetworkTransmitThroughput',
  RDSAWSReadIOPSMetrics = 'ReadIOPS',
  RDSAWSWriteIOPSMetrics = 'WriteIOPS',
  RDSAWDatabaseConnectionsMetrics = 'DatabaseConnections',

  // Dedicated host
  AwsDedicatedHostCpuUtilizationMetric = 'DedicatedHostCPUUtilization',

  // Route 53
  AwsRoute53HealthCheckMetric = 'HealthCheckStatus',

  // CWAgent
  DiskUsedPercentMetrics = 'disk_used_percent',

  // ECS
  ECSCpuUtilizationMetrics = 'CPUUtilization',
  ECSMemoryUtilizationMetrics = 'MemoryUtilization',

  // NAT Gateway
  NatGatewayActiveConnectionCountMetrics = 'ActiveConnectionCount',
  NatGatewayBytesInFromDestinationMetrics = 'BytesInFromDestination',
  NatGatewayBytesOutToDestinationMetrics = 'BytesOutToDestination',

  // RedShift
  RedShiftCpuUtilizationMetrics = 'CPUUtilization',
  RedShiftPercentageDiskSpaceUsedMetrics = 'PercentageDiskSpaceUsed',
  RedShiftReadThroughputMetrics = 'ReadThroughput',
  RedShiftWriteThroughputMetrics = 'WriteThroughput',

  // K8S
  K8sNodeCpuUtilizationMetrics = 'node_cpu_utilization',
  K8sNodeMemoryUtilizationMetrics = 'node_memory_utilization',

  // ElastiCache
  ElastiCacheCpuUtilizationMetrics = 'CPUUtilization',
  ElastiCacheMemoryUtilizationMetrics = 'DatabaseMemoryUsagePercentage',
  ElastiCacheNetworkInMetrics = 'NetworkBytesIn',
  ElastiCacheNetworkOutMetrics = 'NetworkBytesOut',

  // OpenSearch
  OpenSearchCpuUtilizationMetrics = 'CPUUtilization',
  OpenSearchMemoryUtilizationMetrics = 'JVMMemoryPressure',
  
  // Elastic Beanstalk
  AwsElasticBeanstalkCpuUtilizationMetrics = 'CPUUtilization',
  AwsElasticBeanstalkMemoryUtilizationMetrics = 'MemoryUtilization',
}

export enum AwsMetricType {
  CpuUtilizationMetrics = 'CPU_UTILIZATION',
  NetworkInMetrics = 'NETWORK_IN',
  NetworkOutMetrics = 'NETWORK_OUT',
  MemoryUsageMetrics = 'MEMORY_USAGE',
  DiskReadOpsMetrics = 'DISK_READ_OPS',
  DiskWriteOpsMetrics = 'DISK_WRITE_OPS',
  DiskReadBytesMetrics = 'DISK_READ_BYTES',
  DiskWriteBytesMetrics = 'DISK_WRITE_BYTES',
  DiskUsedPercentMetrics = 'DISK_USED_PERCENT',

  // EBS Metrics
  VolumeReadBytesMetrics = 'VOLUME_READ_BYTES',
  VolumeWriteBytesMetrics = 'VOLUME_WRITE_BYTES',
  VolumeReadIOPSMetrics = 'VOLUME_READ_IOPS',
  VolumeWriteIOPSMetrics = 'VOLUME_WRITE_IOPS',
  VolumeReadIOPSPercentMetrics = 'VOLUME_READ_IOPS_PERCENT',
  VolumeWriteIOPPercentMetrics = 'VOLUME_WRITE_IOPS_PERCENT',
  DiskThroughputMetrics = 'DISK_THROUGHPUT',

  // S3 Bucket
  BucketNumberOfObjectMetrics = 'STORAGE_NUMBER_OF_OBJECT',
  BucketS3SizeByteMetrics = 'STORAGE_S3_SIZE_BYTE',
  BucketS3GetRequestMetrics = 'STORAGE_S3_GET_REQUEST',
  BucketS3PutRequestMetrics = 'STORAGE_S3_PUT_REQUEST',

  // DynamoDb
  DynamoDBSuccessfulRequestLatencyMetrics = 'DYNAMO_DB_SUCCESSFULL_REQUEST_LATENCY',
  DynamoDBConsumedReadCapacityUnitsMetrics = 'DYNAMO_DB_CONSUMED_READ_CAPACITY_UNITS',
  DynamoDBConsumedWriteCapacityUnitsMetrics = 'DYNAMO_DB_CONSUMED_WRITE_CAPACITY_UNITS',
  DynamoDBReadThrottleEventsMetrics = 'DYNAMO_DB_READ_THROTTLE_EVENTS',
  DynamoDBWriteThrottleEventsMetrics = 'DYNAMO_DB_WRITE_THROTTLE_EVENTS',
  DynamoDBUsageReadCapacityMetrics = 'DYNAMO_DB_USAGE_READ_CAPACITY_METRICS',
  DynamoDBUsageWriteCapacityMetrics = 'DYNAMO_DB_USAGE_WRITE_CAPACITY_METRICS',

  // CDN
  CdnAwsCloudFrontDistributionRequestMetric = 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_REQUEST_METRIC',
  CdnAwsCloudFrontDistributionBytesUploadedMetric = 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_UPLOADED_METRIC',
  CdnAwsCloudFrontDistributionBytesDownloadedMetric = 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_DOWNLOADED_METRIC',
  CdnAwsCloudFrontDistribution4xxErrorRateMetric = 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_4XX_ERROR_RATE_METRIC',
  CdnAwsCloudFrontDistribution5xxErrorRateMetric = 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_5XX_ERROR_RATE_METRIC',
  CdnAwsCloudFrontDistributionTotalErrorRateMetric = 'CDN_AWS_CLOUDFRONT_DISTRIBUTION_TOTAL_ERROR_RATE_METRIC',

  //LB
  LoadBalancerApplicationAwsProcessedBytesMetric = 'LOAD_BALANCER_APPLICATION_AWS_PROCESSED_BYTES_METRIC',
  LoadBalancerApplicationAwsRequestCountMetric = 'LOAD_BALANCER_APPLICATION_AWS_REQUEST_COUNT_METRIC',
  LoadBalancerNetworkAwsProcessedBytesMetric = 'LOAD_BALANCER_NETWORK_AWS_PROCESSED_BYTES_METRIC',
  LoadBalancerGatewayAwsProcessedBytesMetric = 'LOAD_BALANCER_GATEWAY_AWS_PROCESSED_BYTES_METRIC',

  //RDS
  RDSAWSCpuUtilizationMetrics = 'RDS_AWS_CPU_UTILIZATION_METRIC',
  RDSAWSMemoryUtilizationMetrics = 'RDS_AWS_MEMORY_UTILIZATION_METRIC',
  RDSAWSFreeableMemoryMetrics = 'RDS_AWS_FREEABLE_MEMORY_METRIC',
  RDSAWSNetworkReceiveMetrics = 'RDS_AWS_NETWORK_RECEIVE_METRIC',
  RDSAWSNetworkTransmitMetrics = 'RDS_AWS_NETWORK_TRANSMIT_METRIC',
  RDSAWSReadIOPSMetrics = 'RDS_AWS_READ_IOPS_METRIC',
  RDSAWSWriteIOPSMetrics = 'RDS_AWS_WRITE_IOPS_METRIC',
  RDSAWDatabaseConnectionsMetrics = 'RDS_AWS_DATABASE_CONNECTIONS_METRIC',

  // Dedicated host
  AwsDedicatedHostCpuUtilizationMetric = 'AWS_DEDICATED_HOST_CPU_UTILIZATION_METRIC',

  // Route 53
  AwsRoute53HealthCheckMetric = 'AWS_ROUTE_53_HEALTH_CHECK_METRIC',

  // ECS
  ECSCpuUtilizationMetrics = 'ECS_CPU_UTILIZATION_METRIC',
  ECSMemoryUtilizationMetrics = 'ECS_MEMORY_UTILIZATION_METRIC',

  // NAT Gateway
  NatGatewayActiveConnectionCountMetrics = 'NAT_GATEWAY_ACTIVE_CONNECTION_COUNT_METRIC',
  NatGatewayBytesInFromDestinationMetrics = 'NAT_GATEWAY_BYTES_IN_FROM_DESTINATION_METRIC',
  NatGatewayBytesOutToDestinationMetrics = 'NAT_GATEWAY_BYTES_OUT_TO_DESTINATION_METRIC',

  // RedShift
  RedShiftCpuUtilizationMetrics = 'REDSHIFT_CPU_UTILIZATION_METRIC',
  RedShiftPercentageDiskSpaceUsedMetrics = 'REDSHIFT_PERCENTAGE_DISK_SPACE_USED_METRIC',
  RedShiftReadThroughputMetrics = 'REDSHIFT_READ_THROUGHPUT_METRIC',
  RedShiftWriteThroughputMetrics = 'REDSHIFT_WRITE_THROUGHPUT_METRIC',

  // K8S
  K8sNodeCpuUtilizationMetrics = 'K8S_NODE_CPU_UTILIZATION_METRIC',
  K8sNodeMemoryUtilizationMetrics = 'K8S_NODE_MEMORY_UTILIZATION_METRIC',


  // ElastiCache
  ElastiCacheCpuUtilizationMetrics = 'ELASTICACHE_CPU_UTILIZATION_METRIC',
  ElastiCacheMemoryUtilizationMetrics = 'ELASTICACHE_MEMORY_UTILIZATION_METRIC',
  ElastiCacheNetworkInMetrics = 'ELASTICACHE_NETWORK_IN_METRIC',
  ElastiCacheNetworkOutMetrics = 'ELASTICACHE_NETWORK_OUT_METRIC',

  // OpenSearch
  OpenSearchCpuUtilizationMetrics = 'OPENSEARCH_CPU_UTILIZATION_METRIC',
  OpenSearchMemoryUtilizationMetrics = 'OPENSEARCH_MEMORY_UTILIZATION_METRIC',
  
  // Elastic Beanstalk
  AwsElasticBeanstalkCpuUtilizationMetrics = 'AWS_ELASTIC_BEANSTALK_CPU_UTILIZATION_METRIC',
  AwsElasticBeanstalkMemoryUtilizationMetrics = 'AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION_METRIC',
}

// TODO: move this helper func to more appropriate place
export const awsMetricsCacheKey = {
  allRegions(region: string = 'ap-southeast-1') {
    return `'aws-metrics-fetch-all-regions-${region}-cache-key`
  },
}

@Injectable()
export class AwsBaseMetricsService
  extends BaseMetricsService
  implements ResourceMetricsInterface
{
  protected logger = new Logger(AwsBaseMetricsService.name)
  @Inject()
  prisma: PrismaService
  constructor(
    private readonly metricName: ResourceTypeEnum,
    private readonly namespace: AWS_NAMESPACE,
    private readonly redis: RedisCacheService,
    protected securityService: SecurityService,
  ) {
    super(securityService)
  }

  private get cloudMetricName(): AwsMetricNameEnum {
    return AwsMetricNameEnum[this.metricName]
  }

  protected get performanceMetricType(): PerformanceMetricsTypeEnum {
    return PerformanceMetricsTypeEnum[AwsMetricType[this.metricName]]
  }

  /**
   * Get AWS active regions & handle caching in a week
   * @param credentials
   * @returns
   */
  protected async getActiveRegions(
    credentials: CipherData,
  ): Promise<DescribeRegionsCommandOutput> {
    const region = 'ap-southeast-1' // Singapore
    let regions: DescribeRegionsCommandOutput = await this.redis.get(
      awsMetricsCacheKey.allRegions(region),
    )
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    if (!regions) {
      const client = new EC2Client({
        region,
        credentials: decryptedCredentials,
      })
      const cmd = new DescribeRegionsCommand({ AllRegions: true })
      regions = await client.send(cmd)
      this.redis
        .set(awsMetricsCacheKey.allRegions(region), regions, {
          ttl: DURATION._1_WEEK_S,
        })
        .catch((err) => {
          this.logger.warn(
            `Failed to cache regions for Integration ID ${decryptedCredentials.id}`,
            err?.message,
          )
        })
    }
    return regions
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options: SyncPerformanceMetricsOptionsDto = {
      granularity: RecommendationChartGranularityEnum.HOURLY,
    },
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const { credentials } = integration
    const regions = await this.getActiveRegions(credentials as CipherData)
    const results = []
    const [start, end, period] =
      this.buildParamsGetMetricStatisticsCommandInput(options)
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    for (const region of regions.Regions) {
      const client = new CloudWatchClient({
        region: region.RegionName,
        credentials: decryptedCredentials as any,
      })
      try {
        const metrics = await this.getListMetrics({ region, integration })
        if (metrics.length > 0) {
          for (const metric of metrics) {
            const metricInput: GetMetricStatisticsCommandInput = {
              Namespace: metric.Namespace,
              MetricName: metric.MetricName,
              Dimensions: this.loadDimensions(metric),
              Statistics: ['Average', 'Maximum', 'Minimum', 'Sum'],
              Period: period,
              StartTime: start.toDate(),
              EndTime: end.toDate(),
              Unit: this.getMetricUnit(),
            }
            const cmd = new GetMetricStatisticsCommand(metricInput)
            try {
              const data = await client.send(cmd)
              for (const i of data.Datapoints) {
                if (metricInput.Dimensions && metricInput.Dimensions?.length) {
                  results.push({
                    cloudId: await this.getCloudId(metricInput, integration),
                    Region: region.RegionName,
                    ...i,
                  })
                }
              }
            } catch (error) {
              this.logger.error(error)
            }
          }
        }
      } catch (e) {
        this.logger.warn(
          `Can't get metrics for region ${region.RegionName}, message: ${e}`,
        )
      }
    }
    return await this.transform(jobInfoId, results)
  }

  getMetricUnit() {
    return undefined
  }

  loadDimensions(metric) {
    switch (metric.Namespace) {
      case AWS_NAMESPACE.LOAD_BALANCER_APPLICATION:
      case AWS_NAMESPACE.LOAD_BALANCER_NETWORK:
      case AWS_NAMESPACE.LOAD_BALANCER_GATEWAY:
        return metric.Dimensions.filter((item) => item.Name === 'LoadBalancer')
      case AWS_NAMESPACE.CWAgent: {
        // disk_used_percent
        if (this.cloudMetricName == AwsMetricNameEnum.DiskUsedPercentMetrics) {
          return metric.Dimensions.filter((item) => item.Name === 'InstanceId')
        }
        return metric.Dimensions
      }

      default:
        return metric.Dimensions
    }
  }

  async getCloudId(metricInput, integration?: Integration) {
    const dimensions = metricInput.Dimensions

    if (dimensions.find((i) => i.Name === 'InstanceId')) {
      return dimensions.find((i) => i.Name === 'InstanceId')?.Value
    }

    if (dimensions.find((i) => i.Name === 'BucketName')) {
      return dimensions.find((i) => i.Name === 'BucketName')?.Value
    }

    if (dimensions.find((i) => i.Name === 'TableName')) {
      return dimensions.find((i) => i.Name === 'TableName')?.Value
    }

    // CloudFront Distribution
    if (dimensions.find((i) => i.Name === 'DistributionId')) {
      return dimensions.find((i) => i.Name === 'DistributionId')?.Value
    }

    // LoadBalancer
    if (dimensions.find((i) => i.Name === 'LoadBalancer')) {
      const lbDimension = dimensions.find((i) => i.Name === 'LoadBalancer')
      if (lbDimension) {
        return lbDimension?.Value
      }
    }

    // ECS
    if (dimensions.find((i) => i.Name === 'ServiceName')) {
      return dimensions.find((i) => i.Name === 'ServiceName')?.Value
    }

    // K8S
    if (dimensions.find((i) => i.Name === 'InstanceId')) {
      return dimensions.find((i) => i.Name === 'InstanceId')?.Value
    }

    return dimensions[0]?.Value
  }

  async transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    let resourceIdWithCustomTransformation = null,
      path = ''
    switch (this.namespace) {
      case AWS_NAMESPACE.ECS:
        resourceIdWithCustomTransformation = ECS_RESOURCE_TYPE_ID
        path = 'serviceName'
        break
      case AWS_NAMESPACE.REDSHIFT:
        resourceIdWithCustomTransformation = REDSHIFT_RESOURCE_TYPE_ID
        path = 'ClusterIdentifier'
        break
      case AWS_NAMESPACE.OPENSEARCH:
        resourceIdWithCustomTransformation = OPENSEARCH_RESOURCE_TYPE_ID
        path = 'DomainName'
        break
      default:
        break
    }

    if (!resourceIdWithCustomTransformation) {
      return Promise.resolve(
        rawData.map((data) => ({
          type: this.performanceMetricType,
          regionId: data.Region,
          cloudId: data.cloudId,
          datetime: new Date(data.Timestamp),
          avgValue: data.Average,
          minValue: data.Minimum,
          maxValue: data.Maximum,
          totalValue: data?.Sum,
          unit: this.getUnit(data.Unit),
          jobInfoId,
        })),
      )
    }

    const results = []
    const identifierSet = Array.from(
      new Set(rawData.map((data) => data.cloudId)),
    )
    const instances = []
    const chunks = []
    for (let i = 0; i < identifierSet.length; i += 10000) {
      chunks.push(identifierSet.slice(i, i + 10000))
    }
    this.logger.log(
      `${chunks.length} chunks when ${path}s length is${identifierSet.length}`,
    )
    for (const chunk of chunks) {
      const chunkInstances = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            isDeleted: false,
            resourceState: 'RUNNING',
            OR: chunk.map((name) => ({
              variant: {
                path: [path],
                equals: name,
              },
            })),
            jobInfo: {
              integration: {
                provider: CloudProvider.AWS,
              },
              resourceType: {
                id: resourceIdWithCustomTransformation,
              },
            },
          },
          select: {
            cloudId: true,
            variant: true,
          },
        })

      // Combine the results from this chunk with the overall instances array
      instances.push(...chunkInstances)
    }

    const instanceMap = new Map(
      instances.map((instance) => [
        (instance.variant as any)?.[path],
        instance,
      ]),
    )
    for (const data of rawData) {
      const instance = instanceMap.get(data.cloudId)
      if (!instance) {
        this.logger.warn(
          `No matching instance found for ${path}: ${data.cloudId}`,
        )
        continue
      }
      results.push({
        type: this.performanceMetricType,
        regionId: data.Region,
        cloudId: instance.cloudId,
        datetime: new Date(data.Timestamp),
        avgValue: data.Average,
        minValue: data.Minimum,
        maxValue: data.Maximum,
        totalValue: data.Sum,
        unit: this.getUnit(data.Unit),
        jobInfoId,
      })
    }
    return results
  }

  protected getUnit(unit) {
    switch (this.performanceMetricType) {
      case PerformanceMetricsTypeEnum.DYNAMO_DB_SUCCESSFULL_REQUEST_LATENCY:
        return 'Ms'
      case PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_REQUEST_METRIC:
        return UnitConvertUtils.transformUnitDisplay(Unit.count)
      case PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_UPLOADED_METRIC:
      case PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_DOWNLOADED_METRIC:
        return UnitConvertUtils.transformUnitDisplay(Unit.byte)
      default:
        return unit
    }
  }

  private async getListMetrics({
    region,
    integration,
  }: {
    region: Region
    integration: Integration
  }): Promise<ListMetricsCommandOutput['Metrics']> {
    let nextToken: string
    const metrics: ListMetricsCommandOutput['Metrics'] = []
    const decryptedCredentials = await this.securityService.decrypt(
      integration.credentials as CipherData,
    )
    const client = new CloudWatchClient({
      region: region.RegionName,
      credentials: decryptedCredentials,
    })
    do {
      const listMetricsCommand = new ListMetricsCommand({
        Namespace: this.namespace,
        MetricName: this.cloudMetricName,
        Dimensions: this.getDimensionsListMetricsCommand(),
        NextToken: nextToken,
      })

      const metricsDef = await client.send(listMetricsCommand)
      nextToken = metricsDef.NextToken
      metrics.push(...metricsDef.Metrics)
    } while (nextToken)
    return this.transformListMetrics(metrics)
  }

  getDimensionsListMetricsCommand() {
    return undefined
  }

  transformListMetrics(metrics) {
    switch (this.namespace) {
      case AWS_NAMESPACE.RDS:
        if (metrics.length) {
          const metricDBInstance = []
          metrics.forEach((metric) => {
            if (metric.Dimensions.length) {
              const isDBInstanceIdentifier = metric.Dimensions.find(
                (item) => item.Name === 'DBInstanceIdentifier',
              )
              if (isDBInstanceIdentifier) {
                metricDBInstance.push(metric)
              }
            }
          })

          if (metricDBInstance.length) {
            return metricDBInstance
          }
          return []
        }
        return metrics

      case AWS_NAMESPACE.ECS:
        if (metrics.length) {
          const serviceDimensions = []
          metrics.forEach((metric) => {
            if (metric.Dimensions.length) {
              const isServiceName = metric.Dimensions.find(
                (item) => item.Name === 'ServiceName',
              )
              if (isServiceName) {
                serviceDimensions.push(metric)
              }
            }
          })

          if (serviceDimensions.length) {
            return serviceDimensions
          }
          return []
        }
        return metrics

      case AWS_NAMESPACE.REDSHIFT:
        if (metrics.length) {
          const serviceDimensions = []
          metrics.forEach((metric) => {
            if (
              metric.Dimensions.length === 1 &&
              metric.Dimensions[0].Name === 'ClusterIdentifier'
            ) {
              serviceDimensions.push(metric)
            }
          })

          if (serviceDimensions.length) {
            return serviceDimensions
          }
          return []
        }
        return metrics

      case AWS_NAMESPACE.ELASTICACHE:
        if (metrics.length) {
          const serviceDimensions = []
          metrics.forEach((metric) => {
            if (
              metric.Dimensions.length === 1 &&
              metric.Dimensions[0].Name === 'CacheClusterId'
            ) {
              serviceDimensions.push(metric)
            }
          })

          if (serviceDimensions.length) {
            return serviceDimensions
          }
          return []
        }
        return metrics

      case AWS_NAMESPACE.OPENSEARCH:
        if (metrics.length) {
          const serviceDimensions = []
          metrics.forEach((metric) => {
            if (
              metric.Dimensions.length === 2 &&
              metric.Dimensions[0].Name === 'DomainName'
            ) {
              serviceDimensions.push(metric)
            }
          })

          if (serviceDimensions.length) {
            return serviceDimensions
          }
          return []
        }
        return metrics

      case AWS_NAMESPACE.CI:
        if (metrics.length) {
          const serviceDimensions = []
          metrics.forEach((metric) => {
            if (metric.Dimensions.find((item) => item.Name === 'InstanceId')) {
              serviceDimensions.push(metric)
            }
          })

          if (serviceDimensions.length) {
            return serviceDimensions
          }
          return []
        }
        return metrics

      default:
        return metrics
    }
  }
}
