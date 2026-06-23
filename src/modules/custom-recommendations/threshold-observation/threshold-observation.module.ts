import { JobInfoModule } from '@modules/job-info/job-info.module'
import { Module } from '@nestjs/common'
import { ThresholdObservationResourceMetricsFactory } from '../factories/threshold-observation-resource-metrics.factory'
import { ComputeCpuUtilizationMetricsService } from './metrics/compute-cpu-utilization-metrics.service'
import { ComputeMemoryUsageMetricsService } from './metrics/compute-memory-utilization-metrics.service'
import { ComputeNetworkTrafficMetricsService } from './metrics/compute-network-traffic-metrics.service'
import { ThresholdObservationResolver } from './threshold-observation.resolver'
import { ThresholdObservationService } from './threshold-observation.service'
import { NetworkTrafficMetricsService } from './metrics/network-traffic.service'
import { RDSCpuUtilizationMetricsService } from './metrics/rds-cpu-utilization.service'
import { RDSMemoryUtilizationMetricsService } from './metrics/rds-memory-utilization.service'
import { RDSDatabaseConnectionsMetricsService } from './metrics/rds-db-connections-metrics.service'
import { RDSIOPSUtilizationMetricsService } from './metrics/rds-iops-utilization-metrics.service'
import { DynamoDbUsageReadCapacityMetricsService } from './metrics/dynamo-db-usage-read-capacity.service'
import { NetworkRequestCountMetricsService } from './metrics/network-request-count.service'
import { DynamoDbUsageWriteCapacityMetricsService } from './metrics/dynamo-db-usage-write-capacity.service'
import { VolumeReadIOPSUtilizationMetricsService } from './metrics/volume-read-iops-utilization.service'
import { VolumeWriteIOPSUtilizationMetricsService } from './metrics/volume-write-iops-utilization.service'
import { S3TotalRequestMetricsService } from './metrics/s3-total-request-metric.service'
import { VolumeThroughputPercentMetricsService } from './metrics/volume-throughput-percent-metrics.service'
import { VolumeUsedPercentMetricsService } from './metrics/volume-used-percent-metrics.service'
import { VolumeIOPSPercentMetricsService } from './metrics/volume-iops-percent-metrics.service'
import { DataWarehouseModule } from '@modules/data-warehouse/data-warehouse.module'
import { ECSCpuUtilizationMetricsService } from './metrics/ecs-cpu-utilization-metrics.service'
import { ECSMemoryUtilizationMetricsService } from './metrics/ecs-memory-utilization-metrics.service'
import { NatGatewayActiveConnectionCountMetricsService } from './metrics/nat-gateway-active-connection-count-metrics.service'
import { NatGatewayNetworkTrafficMetricsService } from './metrics/nat-gateway-network-traffic-metrics.service'
import { RedshiftCpuUtilizationMetricsService } from './metrics/redshift-cpu-utilization-metrics.service'
import { RedshiftPercentageDiskSpaceUsedMetricsService } from './metrics/redshift-percentage-disk-space-used-metrics.service'
import { RedshiftIoThroughputUtilizationMetricsService } from './metrics/redshift-io-throughput-utilization-metrics.service'
import { K8sNodeCpuUtilizationMetricsService } from './metrics/k8s-node-cpu-utilization-metrics.service'
import { K8sNodeMemoryUtilizationMetricsService } from './metrics/k8s-node-memory-utilization-metrics.service'
import { ElasticacheCpuUtilizationMetricsService } from './metrics/elasticache-cpu-utilization-metrics.service'
import { ElasticacheMemoryUtilizationMetricsService } from './metrics/elasticache-memory-utilization-metrics.service'
import { ElasticacheNetworkTrafficMetricsService } from './metrics/elasticache-network-traffic-metrics.service'
import { OpenSearchCpuUtilizationMetricsService } from './metrics/opensearch-cpu-utilization-metrics.service'
import { OpenSearchMemoryUtilizationMetricsService } from './metrics/opensearch-memory-utilization-metrics.service'
import { AzAppServiceCpuUtilizationMetricsService } from './metrics/az-app-service-cpu-utilization-metric.service'
import { AzAppServiceMemoryUsageMetricsService } from './metrics/az-app-service-memory-utilization-metric.service'
import { AwsElasticBeanstalkCpuUtilizationMetricsService } from './metrics/aws-elastic-beanstalk-cpu-utilization-metric.service'
import { AwsElasticBeanstalkMemoryUsageMetricsService } from './metrics/aws-elastic-beanstalk-memory-utilization-metric.service'
import { LoadBalancerByteCountMetricService } from './metrics/load-balancer-byte-count-metric.service'
import { LoadBalancerSnatConnectionCountMetricService } from './metrics/load-balancer-snat-connection-count-metric.service'
import { SynapseAnalyticsCpuUtilizationMetricsService } from './metrics/synapse-analytics-cpu-utilization-metrics.service'
import { SynapseAnalyticsDwuUtilizationMetricsService } from './metrics/synapse-analytics-dwu-utilization-metrics.service'
import { AzureCacheCpuUtilizationMetricsService } from './metrics/azure-cache-cpu-utilization-metrics.service'
import { AzureCacheConnectedClientsMetricsService } from './metrics/azure-cache-connected-clients-metrics.service'
import { MemorystoreCpuUtilizationMetricsService } from './metrics/memorystore-cpu-utilization-metrics.service'
import { MemorystoreMemoryUtilizationMetricsService } from './metrics/memorystore-memory-utilization-metrics.service'
import { CloudFunctionMemoryUtilizationMetricsService } from './metrics/cloud-function-memory-metrics.service'
import { SnowflakeWarehouseMetricsService } from './metrics/snowflake-warehouse.metrics.service'
import { DatabricksClusterMetricsService } from './metrics/databricks-cluster-metrics.service'

@Module({
  imports: [JobInfoModule, DataWarehouseModule],
  providers: [
    ThresholdObservationService,
    ThresholdObservationResolver,
    ThresholdObservationResourceMetricsFactory,
    ComputeCpuUtilizationMetricsService,
    ComputeMemoryUsageMetricsService,
    ComputeNetworkTrafficMetricsService,
    NetworkTrafficMetricsService,
    RDSCpuUtilizationMetricsService,
    RDSMemoryUtilizationMetricsService,
    RDSDatabaseConnectionsMetricsService,
    RDSIOPSUtilizationMetricsService,
    DynamoDbUsageReadCapacityMetricsService,
    DynamoDbUsageWriteCapacityMetricsService,
    NetworkRequestCountMetricsService,
    VolumeReadIOPSUtilizationMetricsService,
    VolumeWriteIOPSUtilizationMetricsService,
    VolumeThroughputPercentMetricsService,
    VolumeUsedPercentMetricsService,
    VolumeIOPSPercentMetricsService,
    S3TotalRequestMetricsService,
    ECSCpuUtilizationMetricsService,
    ECSMemoryUtilizationMetricsService,
    NatGatewayActiveConnectionCountMetricsService,
    NatGatewayNetworkTrafficMetricsService,
    RedshiftCpuUtilizationMetricsService,
    RedshiftPercentageDiskSpaceUsedMetricsService,
    RedshiftIoThroughputUtilizationMetricsService,
    K8sNodeCpuUtilizationMetricsService,
    K8sNodeMemoryUtilizationMetricsService,
    ElasticacheCpuUtilizationMetricsService,
    ElasticacheMemoryUtilizationMetricsService,
    ElasticacheNetworkTrafficMetricsService,
    OpenSearchCpuUtilizationMetricsService,
    OpenSearchMemoryUtilizationMetricsService,
    AzAppServiceCpuUtilizationMetricsService,
    AzAppServiceMemoryUsageMetricsService,
    LoadBalancerByteCountMetricService,
    LoadBalancerSnatConnectionCountMetricService,
    AwsElasticBeanstalkCpuUtilizationMetricsService,
    AwsElasticBeanstalkMemoryUsageMetricsService,
    SynapseAnalyticsCpuUtilizationMetricsService,
    SynapseAnalyticsDwuUtilizationMetricsService,
    AzureCacheCpuUtilizationMetricsService,
    AzureCacheConnectedClientsMetricsService,
    MemorystoreCpuUtilizationMetricsService,
    MemorystoreMemoryUtilizationMetricsService,
    CloudFunctionMemoryUtilizationMetricsService,
    SnowflakeWarehouseMetricsService,
    DatabricksClusterMetricsService,
  ],
  exports: [ThresholdObservationService],
})
export class ThresholdObservationModule {}
