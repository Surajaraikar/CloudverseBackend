import { Injectable, Logger } from '@nestjs/common'
import { ISyncFactory } from '../../base/sync-factory.interface'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ComputeCpuUtilizationMetricsService } from '../threshold-observation/metrics/compute-cpu-utilization-metrics.service'
import { ComputeMemoryUsageMetricsService } from '../threshold-observation/metrics/compute-memory-utilization-metrics.service'
import { ComputeNetworkTrafficMetricsService } from '../threshold-observation/metrics/compute-network-traffic-metrics.service'
import { NetworkTrafficMetricsService } from '../threshold-observation/metrics/network-traffic.service'
import { RDSCpuUtilizationMetricsService } from '../threshold-observation/metrics/rds-cpu-utilization.service'
import { RDSMemoryUtilizationMetricsService } from '../threshold-observation/metrics/rds-memory-utilization.service'
import { RDSDatabaseConnectionsMetricsService } from '../threshold-observation/metrics/rds-db-connections-metrics.service'
import { RDSIOPSUtilizationMetricsService } from '../threshold-observation/metrics/rds-iops-utilization-metrics.service'
import { DynamoDbUsageReadCapacityMetricsService } from '../threshold-observation/metrics/dynamo-db-usage-read-capacity.service'
import { NetworkRequestCountMetricsService } from '../threshold-observation/metrics/network-request-count.service'
import { DynamoDbUsageWriteCapacityMetricsService } from '../threshold-observation/metrics/dynamo-db-usage-write-capacity.service'
import { VolumeReadIOPSUtilizationMetricsService } from '../threshold-observation/metrics/volume-read-iops-utilization.service'
import { VolumeWriteIOPSUtilizationMetricsService } from '../threshold-observation/metrics/volume-write-iops-utilization.service'
import { S3TotalRequestMetricsService } from '../threshold-observation/metrics/s3-total-request-metric.service'
import { VolumeThroughputPercentMetricsService } from '../threshold-observation/metrics/volume-throughput-percent-metrics.service'
import { VolumeUsedPercentMetricsService } from '../threshold-observation/metrics/volume-used-percent-metrics.service'
import { VolumeIOPSPercentMetricsService } from '../threshold-observation/metrics/volume-iops-percent-metrics.service'
import { ECSCpuUtilizationMetricsService } from '../threshold-observation/metrics/ecs-cpu-utilization-metrics.service'
import { ECSMemoryUtilizationMetricsService } from '../threshold-observation/metrics/ecs-memory-utilization-metrics.service'
import { NatGatewayActiveConnectionCountMetricsService } from '../threshold-observation/metrics/nat-gateway-active-connection-count-metrics.service'
import { NatGatewayNetworkTrafficMetricsService } from '../threshold-observation/metrics/nat-gateway-network-traffic-metrics.service'
import { RedshiftCpuUtilizationMetricsService } from '../threshold-observation/metrics/redshift-cpu-utilization-metrics.service'
import { RedshiftPercentageDiskSpaceUsedMetricsService } from '../threshold-observation/metrics/redshift-percentage-disk-space-used-metrics.service'
import { RedshiftIoThroughputUtilizationMetricsService } from '../threshold-observation/metrics/redshift-io-throughput-utilization-metrics.service'
import { K8sNodeCpuUtilizationMetricsService } from '../threshold-observation/metrics/k8s-node-cpu-utilization-metrics.service'
import { K8sNodeMemoryUtilizationMetricsService } from '../threshold-observation/metrics/k8s-node-memory-utilization-metrics.service'
import { ElasticacheCpuUtilizationMetricsService } from '../threshold-observation/metrics/elasticache-cpu-utilization-metrics.service'
import { ElasticacheMemoryUtilizationMetricsService } from '../threshold-observation/metrics/elasticache-memory-utilization-metrics.service'
import { ElasticacheNetworkTrafficMetricsService } from '../threshold-observation/metrics/elasticache-network-traffic-metrics.service'
import { OpenSearchCpuUtilizationMetricsService } from '../threshold-observation/metrics/opensearch-cpu-utilization-metrics.service'
import { OpenSearchMemoryUtilizationMetricsService } from '../threshold-observation/metrics/opensearch-memory-utilization-metrics.service'
import {AzAppServiceCpuUtilizationMetricsService} from '../threshold-observation/metrics/az-app-service-cpu-utilization-metric.service'
import {AzAppServiceMemoryUsageMetricsService} from '../threshold-observation/metrics/az-app-service-memory-utilization-metric.service'
import { LoadBalancerByteCountMetricService } from '../threshold-observation/metrics/load-balancer-byte-count-metric.service'
import { LoadBalancerSnatConnectionCountMetricService } from '../threshold-observation/metrics/load-balancer-snat-connection-count-metric.service'
import { AwsElasticBeanstalkCpuUtilizationMetricsService } from '../threshold-observation/metrics/aws-elastic-beanstalk-cpu-utilization-metric.service'
import { AwsElasticBeanstalkMemoryUsageMetricsService } from '../threshold-observation/metrics/aws-elastic-beanstalk-memory-utilization-metric.service'

@Injectable()
export class ThresholdObservationResourceMetricsFactory
  implements ISyncFactory
{
  constructor(
    private readonly cpuUtilitzationMetricService: ComputeCpuUtilizationMetricsService,
    private readonly memoryUsageMetricService: ComputeMemoryUsageMetricsService,
    private readonly computeNetworkTrafficMetricService: ComputeNetworkTrafficMetricsService,
    private readonly networkTrafficMetricService: NetworkTrafficMetricsService,
    private readonly rdsCpuUtilizationMetricsService: RDSCpuUtilizationMetricsService,
    private readonly rdsMemoryUtilizationMetricsService: RDSMemoryUtilizationMetricsService,
    private readonly rdsDatabaseConnectionsMetricsService: RDSDatabaseConnectionsMetricsService,
    private readonly rdsIopsUtilizationMetricsService: RDSIOPSUtilizationMetricsService,
    private readonly dynamoDbUsageReadCapacityMetricsService: DynamoDbUsageReadCapacityMetricsService,
    private readonly dynamoDbUsageWriteCapacityMetricsService: DynamoDbUsageWriteCapacityMetricsService,
    private readonly networkRequestCountMetricsService: NetworkRequestCountMetricsService,
    private readonly volumeReadIOPSUtilizationMetricsService: VolumeReadIOPSUtilizationMetricsService,
    private readonly volumeWriteIOPSUtilizationMetricsService: VolumeWriteIOPSUtilizationMetricsService,
    private readonly volumeThroughputPercentMetricsService: VolumeThroughputPercentMetricsService,
    private readonly volumeUsedPercentMetricsService: VolumeUsedPercentMetricsService,
    private readonly volumeIOPSPercentMetricsService: VolumeIOPSPercentMetricsService,
    private readonly s3TotalRequestMetricsService: S3TotalRequestMetricsService,
    private readonly ecsCpuUtilizationMetricsService: ECSCpuUtilizationMetricsService,
    private readonly ecsMemoryUtilizationMetricsService: ECSMemoryUtilizationMetricsService,
    private readonly natGatewayActiveConnectionCountMetricsService: NatGatewayActiveConnectionCountMetricsService,
    private readonly natGatewayNetworkTrafficMetricsService: NatGatewayNetworkTrafficMetricsService,
    private readonly redshiftCpuUtilizationMetricsService: RedshiftCpuUtilizationMetricsService,
    private readonly redshiftPercentageDiskSpaceUsedMetricsService: RedshiftPercentageDiskSpaceUsedMetricsService,
    private readonly redshiftIoThroughputUtilizationMetricsService: RedshiftIoThroughputUtilizationMetricsService,
    private readonly k8sNodeCpuUtilizationMetricsService: K8sNodeCpuUtilizationMetricsService,
    private readonly k8sNodeMemoryUtilizationMetricsService: K8sNodeMemoryUtilizationMetricsService,
    private readonly elasticacheCpuUtilizationMetricsService: ElasticacheCpuUtilizationMetricsService,
    private readonly elasticacheMemoryUtilizationMetricsService: ElasticacheMemoryUtilizationMetricsService,
    private readonly elasticacheNetworkTrafficMetricsService: ElasticacheNetworkTrafficMetricsService,
    private readonly openSearchCpuUtilizationMetricsService: OpenSearchCpuUtilizationMetricsService,
    private readonly openSearchMemoryUtilizationMetricsService: OpenSearchMemoryUtilizationMetricsService,
    private readonly azAppServiceCpuUtilizationMetricsService: AzAppServiceCpuUtilizationMetricsService,
    private readonly azAppServiceMemoryUsageMetricService: AzAppServiceMemoryUsageMetricsService,
    private readonly loadBalancerByteCountMetricService: LoadBalancerByteCountMetricService,
    private readonly loadBalancerSnatConnectionCountMetricService: LoadBalancerSnatConnectionCountMetricService,
    private readonly awsElasticBeanstalkCpuUtilizationMetricsService: AwsElasticBeanstalkCpuUtilizationMetricsService,
    private readonly awsElasticBeanstalkMemoryUsageMetricsService: AwsElasticBeanstalkMemoryUsageMetricsService,
  ) {}

  private logger = new Logger(ThresholdObservationResourceMetricsFactory.name)

  getCloudService(name: string, provider: CloudProvider) {
    switch (name) {
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_COMPUTE_CPU_UTILIZATION:
        return this.cpuUtilitzationMetricService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_COMPUTE_MEMORY_UTILIZATION:
        return this.memoryUsageMetricService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_COMPUTE_NETWORK_TRAFFIC:
        return this.computeNetworkTrafficMetricService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_NETWORK_TRAFFIC:
        return this.networkTrafficMetricService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_CPU_UTILIZATION:
        return this.rdsCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_MEMORY_UTILIZATION:
        return this.rdsMemoryUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_DATABASE_CONNECTIONS:
        return this.rdsDatabaseConnectionsMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_IOPS_UTILIZATION:
        return this.rdsIopsUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_DYNAMO_DB_USAGE_READ_CAPACITY:
        return this.dynamoDbUsageReadCapacityMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_DYNAMO_DB_USAGE_WRITE_CAPACITY:
        return this.dynamoDbUsageWriteCapacityMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_NETWORK_REQUEST_COUNT:
        return this.networkRequestCountMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_READ_IOPS_PERCENT:
        return this.volumeReadIOPSUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_WRITE_IOPS_PERCENT:
        return this.volumeWriteIOPSUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_S3_TOTAL_REQUEST:
        return this.s3TotalRequestMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_IOPS_PERCENT:
        return this.volumeIOPSPercentMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_USED_PERCENT:
        return this.volumeUsedPercentMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_THROUGHPUT_PERCENT:
        return this.volumeThroughputPercentMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_ECS_CPU_UTILIZATION:
        return this.ecsCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_ECS_MEMORY_UTILIZATION:
        return this.ecsMemoryUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_NAT_GATEWAY_ACTIVE_CONNECTION_COUNT:
        return this.natGatewayActiveConnectionCountMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_NAT_GATEWAY_NETWORK_TRAFFIC:
        return this.natGatewayNetworkTrafficMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_REDSHIFT_CPU_UTILIZATION:
        return this.redshiftCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_REDSHIFT_PERCENTAGE_DISK_SPACE_USED:
        return this.redshiftPercentageDiskSpaceUsedMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_REDSHIFT_IO_THROUGHPUT_UTILIZATION:
        return this.redshiftIoThroughputUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_K8S_NODE_CPU_UTILIZATION:
        return this.k8sNodeCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_K8S_NODE_MEMORY_UTILIZATION:
        return this.k8sNodeMemoryUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_ELASTICACHE_CPU_UTILIZATION:
        return this.elasticacheCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_ELASTICACHE_MEMORY_UTILIZATION:
        return this.elasticacheMemoryUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_ELASTICACHE_NETWORK_TRAFFIC:
        return this.elasticacheNetworkTrafficMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_OPENSEARCH_CPU_UTILIZATION:
        return this.openSearchCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_OPENSEARCH_MEMORY_UTILIZATION:
        return this.openSearchMemoryUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_AZ_APP_SERVICE_CPU_UTILIZATION:
        return this.azAppServiceCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_AZ_APP_SERVICE_MEMORY_UTILIZATION:
        return this.azAppServiceMemoryUsageMetricService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_LOAD_BALANCER_BYTE:
        return this.loadBalancerByteCountMetricService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_LOAD_BALANCER_SNAT:
        return this.loadBalancerSnatConnectionCountMetricService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_AWS_ELASTIC_BEANSTALK_CPU_UTILIZATION:
        return this.awsElasticBeanstalkCpuUtilizationMetricsService
      case ResourceTypeEnum.THRESHOLD_OBSERVATION_AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION:
        return this.awsElasticBeanstalkMemoryUsageMetricsService
      default:
        this.logger.warn(`Service ${name} not found!`)
        return null
    }
  }
}
