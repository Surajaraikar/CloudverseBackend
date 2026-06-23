import { Module } from '@nestjs/common'
import { ResourceMetricsService } from './resource-metrics.service'
import { ResourceMetricsResolver } from './resource-metrics.resolver'
import { JobInfoModule } from '../job-info/job-info.module'
import { ResourceMetricsFactory } from './factories/resource-metrics.factory'
import { AwsCpuUtilizationMetricsService } from './cpu-utilization/aws-cpu-utilization-metrics.service'
import { GcpCpuUtilizationMetricsService } from './cpu-utilization/gcp-cpu-utilization-metrics.service'
import { AzureCpuUtilizationMetricsService } from './cpu-utilization/azure-cpu-utilization-metrics.service'
import { AwsNetworkInMetricsService } from './network-in/aws-network-in-metrics.service'
import { AwsNetworkOutMetricsService } from './network-out/aws-network-out-metrics.service'
import { AzureNetworkInMetricsService } from './network-in/azure-network-in-metrics.service'
import { AzureNetworkOutMetricsService } from './network-out/azure-cpu-utilization-metrics.service'
import { GcpNetworkInMetricsService } from './network-in/gcp-network-in-metrics.service'
import { GcpNetworkOutMetricsService } from './network-out/gcp-network-out-metrics.service'
import { GcpMemoryUsageService } from './memory-usage/gcp-memory-usage.service'
import { AwsDiskReadOpsMetricsService } from './disk-read-ops/aws-disk-read-ops-metrics.service'
import { AwsDiskWriteOpsMetricsService } from './disk-write-ops/aws-disk-write-ops-metrics.service'
import { HuaweiCpuUtilizationMetricsService } from './cpu-utilization/huawei-cpu-utilization-metrics.service'
import { AwsDiskReadBytesMetricsService } from './disk-read-bytes/aws-disk-read-bytes-metrics.service'
import { AwsDiskWriteBytesMetricsService } from './disk-write-bytes/aws-disk-write-bytes-metrics.service'
import { AlcCpuUtilizationMetricsService } from './cpu-utilization/alc-cpu-utilization-metrics.service'
import { AlcDiskReadOpsMetricsService } from './disk-read-ops/alc-disk-read-ops-metrics.service'
import { AlcDiskWriteOpsMetricsService } from './disk-write-ops/alc-disk-write-ops-metrics.service'
import { AlcNetworkOutMetricsService } from './network-out/alc-network-out-metrics.service'
import { AlcNetworkInMetricsService } from './network-in/alc-network-in-metrics.service'
import { AlcDiskWriteBytesMetricsService } from './disk-write-bytes/alc-disk-write-bytes-metrics.service'
import { AlcDiskReadBytesMetricsService } from './disk-read-bytes/alc-disk-read-bytes-metrics.service'
import { AlcVolumeReadBytesMetricsService } from '@modules/resource-metrics/volume-read-bytes/alc-volume-read-bytes-metrics.service'
import { AlcVolumeWriteBytesMetricsService } from './volume-write-bytes/alc-volume-write-bytes-metrics.service'
import { AwsVolumeReadBytesMetricsService } from '@modules/resource-metrics/volume-read-bytes/aws-volume-read-bytes-metrics.service'
import { AwsVolumeWriteBytesMetricsService } from '@modules/resource-metrics/volume-write-bytes/aws-volume-write-bytes-metrics.service'
import { HuaweiMemoryUsageMetricsService } from '@modules/resource-metrics/memory-usage/huawei-memory-usage-metrics.service'
import { HuaweiDiskReadOpsMetricsService } from '@modules/resource-metrics/disk-read-ops/huawei-disk-read-ops-metrics.service'
import { HuaweiDiskWriteOpsMetricsService } from '@modules/resource-metrics/disk-write-ops/huawei-disk-write-ops-metrics.service'
import { HuaweiDiskWriteBytesMetricsService } from '@modules/resource-metrics/disk-write-bytes/huawei-disk-write-bytes-metrics.service'
import { HuaweiNetworkOutMetricsService } from '@modules/resource-metrics/network-out/huawei-network-out-metrics.service'
import { HuaweiNetworkInMetricsService } from '@modules/resource-metrics/network-in/huawei-network-in-metrics.service'
import { HuaweiDiskReadBytesMetricsService } from '@modules/resource-metrics/disk-read-bytes/huawei-disk-read-bytes-metrics.service'
import { HuaweiVolumeReadBytesMetricsService } from '@modules/resource-metrics/volume-read-bytes/huawei-volume-read-bytes-metrics.service'
import { HuaweiVolumeWriteBytesMetricsService } from '@modules/resource-metrics/volume-write-bytes/huawei-volume-write-bytes-metrics.service'
import { GcpDiskReadBytesMetricsService } from '@modules/resource-metrics/disk-read-bytes/gcp-disk-read-bytes-metrics.service'
import { GcpDiskWriteBytesMetricsService } from '@modules/resource-metrics/disk-write-bytes/gcp-disk-write-bytes-metrics.service'
import { GcpDiskReadOpsMetricsService } from '@modules/resource-metrics/disk-read-ops/gcp-disk-read-ops-metrics.service'
import { GcpDiskWriteOpsMetricsService } from '@modules/resource-metrics/disk-write-ops/gcp-disk-write-ops-metrics.service'
import { TccCpuUtilizationMetricsService } from '@modules/resource-metrics/cpu-utilization/tcc-cpu-utilization-metrics.service'
import { TccMemoryUsageService } from '@modules/resource-metrics/memory-usage/tcc-memory-usage.service'
import { TccNetworkInMetricsService } from '@modules/resource-metrics/network-in/tcc-network-in-metrics.service'
import { TccNetworkOutMetricsService } from '@modules/resource-metrics/network-out/tcc-network-out-metrics.service'
import { AlcMemoryUsageMetricsService } from './memory-usage/alc-memory-usage.service'
import { TccDiskReadBytesMetricsService } from '@modules/resource-metrics/disk-read-bytes/tcc-disk-read-bytes-metrics.service'
import { TccDiskWriteBytesMetricsService } from '@modules/resource-metrics/disk-write-bytes/tcc-disk-write-bytes-metrics.service'
import { TccDiskReadOpsMetricsService } from '@modules/resource-metrics/disk-read-ops/tcc-disk-read-ops-metrics.service'
import { TccDiskWriteOpsMetricsService } from '@modules/resource-metrics/disk-write-ops/tcc-disk-write-ops.metrics.service'
import { TccVolumeReadBytesMetricsService } from '@modules/resource-metrics/volume-read-bytes/tcc-volume-read-bytes-metrics.service'
import { TccVolumeWriteBytesMetricsService } from '@modules/resource-metrics/volume-write-bytes/tcc-volume-write-bytes-metrics.service'
import { AzureDiskReadBytesMetricsService } from '@modules/resource-metrics/disk-read-bytes/azure-disk-read-bytes-metrics.service'
import { AzureDiskWriteBytesMetricsService } from '@modules/resource-metrics/disk-write-bytes/azure-disk-write-bytes-metrics.service'
import { AzureMemoryUsageService } from '@modules/resource-metrics/memory-usage/azure-memory-usage.service'
import { AzureDiskReadOpsMetricsService } from '@modules/resource-metrics/disk-read-ops/azure-disk-read-ops-metrics.service'
import { AzureDiskWriteOpsMetricsService } from '@modules/resource-metrics/disk-write-ops/azure-disk-write-ops-metrics.service'
import { AzureVolumeReadBytesMetricsService } from '@modules/resource-metrics/volume-read-bytes/azure-volume-read-bytes-metrics.service'
import { AzureVolumeWriteBytesMetricsService } from '@modules/resource-metrics/volume-write-bytes/azure-volume-write-bytes-metrics.service'
import { TccLoadBalancerPublicTrafficInMetricsService } from '@modules/resource-metrics/load-balancer/tcc-load-balancer-public-traffic-in.service'
import { TccLoadBalancerPublicTrafficOutMetricsService } from '@modules/resource-metrics/load-balancer/tcc-load-balancer-public-traffic-out.service'
import { AlcRIUtilizationMetricsService } from './RI-utilization/alc-ri-utilization-metrics.service'
import { AlcRICoverageMetricsService } from './RI-coverage/alc-ri-coverage-metrics.service'
import { AlcLoadBalancerOutService } from './load-balancer/alc-load-balancer-traffic-out.service'
import { AlcLoadBalancerInService } from './load-balancer/alc-load-balancer-traffic-in.service'
import { AwsS3BucketMetricsService } from './S3-bucket/aws-s3-bucket-metrics.service'
import { DynamoDBSuccessfulRequestLatencyMetricsService } from './dynamo-db/aws-dynamo-db-successfull-request-latency-metrics.service'
import { DynamoDBDynamoDBConsumedReadCapacityUnitsMetricsService } from './dynamo-db/aws-dynamo-db-consumed-read-capacity-units-metrics.service'
import { DynamoDBConsumedWriteCapacityUnitsMetricsService } from './dynamo-db/aws-dynamo-db-consumed-write-capacity-units-metrics.service'
import { DynamoDBReadThrottleEventsMetricsService } from './dynamo-db/aws-dynamo-db-read-throttle-events-metrics.service'
import { DynamoDBWriteThrottleEventsMetricsService } from './dynamo-db/aws-dynamo-db-write-throttle-events-metrics.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { SecurityModule } from '../security/security.module'
import { ClickHouseModule } from '@modules/clickhouse/clickhouse.module'
import { AlcOSSUserStorageUltilizationMetricsService } from './object-storage/alc-oss-user-storage-ultilization-metric.service'
import { AlcOSSBucketInternetOutboundMetricsService } from './object-storage/alc-oss-bucket-internet-outbound-metric.service'
import { AlcOSSBucketStorageUltilizationMetricsService } from './object-storage/alc-oss-bucket-storage-ultilization-metric.service'
// import { AlcOSSUserInternetInboundMetricsService } from './object-storage/alc-oss-user-internet-inboud-metric.service'
// import { AlcOSSUserInternetOutboundMetricsService } from './object-storage/alc-oss-user-internet-outboud-metric.service'
import { AlcOSSUserInternetTXMetricsService } from './object-storage/alc-oss-user-internet-TX-metric.service'
import { QueueModule } from '@modules/queue/queue.module'
import { AwsCloudFrontDistributionRequestMetricService } from './cloudfront-metrics/cloudfront-distribution-request/aws-cloudfront-distribution-request-metric.service'
import { AwsCloudFrontDistributionTotalErrorRateMetricService } from './cloudfront-metrics/cloudfront-distribution-total-error-rate/aws-cloudfront-distribution-total-error-rate-metric.service'
import { AwsCloudFrontDistribution4xxErrorRateMetricService } from './cloudfront-metrics/cloudfront-distribution-4xx-error-rate/aws-cloudfront-distribution-4xx-error-rate-metric.service'
import { AwsCloudFrontDistribution5xxErrorRateMetricService } from './cloudfront-metrics/cloudfront-distribution-5xx-error-rate/aws-cloudfront-distribution-5xx-error-rate-metric.service'
import { AwsCloudFrontDistributionBytesDownloadedMetricService } from './cloudfront-metrics/cloudfront-distribution-bytes-downloaded/aws-cloudfront-distribution-bytes-downloaded-metric.service'
import { AwsCloudFrontDistributionBytesUploadedMetricService } from './cloudfront-metrics/cloudfront-distribution-bytes-uploaded/aws-cloudfront-distribution-bytes-uploaded-metric.service'
import { AwsLoadBalancerApplicationProcessedByteMetricsService } from './load-balancer/aws-load-balancer-application-processed-byte.service'
import { AwsLoadBalancerGatewayProcessedByteMetricsService } from './load-balancer/aws-load-balancer-gateway-processed-byte.service'
import { AwsLoadBalancerNetworkProcessedByteMetricsService } from './load-balancer/aws-load-balancer-network-processed-byte.service'
import { AzureLoadBalancerByteCountService } from './load-balancer/azure-load-balancer-byte-count.service'
import { RDSAWSCpuUtilizationMetricsService } from './rds/rds-aws-cpu-utilization-metrics.service'
import { RDSAWDatabaseConnectionsMetricsService } from './rds/rds-aws-db-connections-metrics.service'
import { RDSAWSFreeableMemoryMetricsService } from './rds/rds-aws-freeable-memory-metrics.service'
import { RDSAWSMemoryUtilizationMetricsService } from './rds/rds-aws-memory-utilization-metrics.service'
import { RDSAWSNetworkReceiveMetricsService } from './rds/rds-aws-network-receive-metrics.service'
import { RDSAWSNetworkTransmitMetricsService } from './rds/rds-aws-network-transmit-metrics.service'
import { RDSAWSReadIOPSMetricsService } from './rds/rds-aws-read-iops-metrics.service'
import { RDSAWSWriteIOPSMetricsService } from './rds/rds-aws-write-iops-metrics.service'
import { AwsLoadBalancerApplicationRequestCountMetricsService } from './load-balancer/aws-load-balancer-application-request-count.service'
import { DynamoDBUsageReadCapacityMetricsService } from './dynamo-db/aws-dynamo-db-usage-read-capacity-metrics.service'
import { DynamoDBUsageWriteCapacityMetricsService } from './dynamo-db/aws-dynamo-db-usage-write-capacity-metrics.service'
import { GcpLoadBalancerRequestByteMetricsService } from './load-balancer/gcp-load-balancer-request-byte.service'
import { GcpLoadBalancerResponseByteMetricsService } from './load-balancer/gcp-load-balancer-response-byte.service'
import { AwsDedicatedHostCpuUtilizationMetricsService } from './host/aws-dedicated-host-cpu-utilization.service'
import { AwsRoute53HealthCheckMetricsService } from './domain/aws-route-53-health-check-metrics.service'
import { AwsVolumeReadIOPSMetricsService } from './volume-read-iops/aws-volume-read-iops-metrics.service'
import { AwsVolumeWriteIOPSMetricsService } from './volume-write-iops/aws-volume-write-iops-metrics.service'
import { AzureVolumeReadIOPSMetricsService } from './volume-read-iops/azure-volume-read-iops-metrics.service'
import { AzureVolumeWriteIOPSMetricsService } from './volume-write-iops/azure-volume-write-iops-metrics.service'
import { AwsVolumeReadIOPSPercentMetricsService } from './volume-read-iops/aws-volume-read-iops-percent-metrics.service'
import { AwsVolumeWriteIOPSPercentMetricsService } from './volume-write-iops/aws-volume-write-iops-percent-metrics.service'
import { AzureVolumeReadIOPSPercentMetricsService } from './volume-read-iops/azure-volume-read-iops-percent-metrics.service'
import { AzureVolumeWriteIOPSPercentMetricsService } from './volume-write-iops/azure-volume-write-iops-percent-metrics.service'
import { AwsS3PutRequestMetricsService } from './S3-bucket/aws-s3-put-request-metrics.service'
import { AwsS3GetRequestMetricsService } from './S3-bucket/aws-s3-get-request-metrics.service'
import { AwsS3SizeByteMetricsService } from './S3-bucket/aws-s3-size-byte.service'
import { AzureStorageBlobAvailabilityMetricsService } from './blob-storage/azure-storage-blob-availability-metrics.service'
import { AzureStorageBlobCapacityMetricsService } from './blob-storage/azure-storage-blob-capacity-metrics.service'
import { AzureStorageBlobContainerCountMetricsService } from './blob-storage/azure-storage-blob-container-count-metrics.service'
import { AzureStorageBlobCountMetricsService } from './blob-storage/azure-storage-blob-count-metrics.service'
import { AzureStorageBlobEgressMetricsService } from './blob-storage/azure-storage-blob-egress-metrics.service'
import { AzureStorageBlobIndexCapMetricsService } from './blob-storage/azure-storage-blob-index-cap-metrics.service'
import { AzureStorageBlobIngressMetricsService } from './blob-storage/azure-storage-blob-ingress-metrics.service'
import { AzureStorageBlobTransactionsMetricsService } from './blob-storage/azure-storage-blob-transactions-metrics.service'
import { AzureStorageUsedCapacityMetricsService } from './azure-account-storage/azure-storage-used-capacity-metrics.service'
import { AzureAccountStorageAvailabilityMetricsService } from './azure-account-storage/azure-account-storage-availability-metrics.service'
import { AzureAccountStorageEgressMetricsService } from './azure-account-storage/azure-account-storage-egress-metrics.service'
import { AzureAccountStorageIngressMetricsService } from './azure-account-storage/azure-account-storage-ingress-metrics.service'
import { AzureAccountStorageSuccessE2eLatencyMetricsService } from './azure-account-storage/azure-account-storage-success-e2e-latency-metrics.service'
import { AzureAccountStorageSuccessServerLatencyMetricsService } from './azure-account-storage/azure-account-storage-success-server-latency-metrics.service'
import { AzureAccountStorageTransactionsMetricsService } from './azure-account-storage/azure-account-storage-transactions-metrics.service'
import { AwsDiskUsedPercentMetricsService } from './disk-used-percent/aws-disk-used-percent-metrics.service'
import { AwsDiskThroughputMetricsService } from './disk-throughput/aws-disk-throughput-metrics.service'
import { AzureDiskUsedPercentMetricsService } from './disk-used-percent/azure-disk-used-percent-metrics.service'
import { AzureThroughputMetricsService } from './disk-throughput/azure-disk-throughput-metrics.service'
import { GcpDiskUsedPercentMetricsService } from './disk-used-percent/gcp-disk-used-percent-metrics.service'
import { GcpDiskThroughputMetricsService } from './disk-throughput/gcp-disk-throughput-metrics.service'
import { AwsMemoryUsageMetricsService } from './memory-usage/aws-memory-usage-metrics.service'
import { RdsGcpCpuUtilizationMetricsService } from '@modules/resource-metrics/rds/rds-gcp-cpu-utilization-metrics.service'
import { RdsGcpNetworkReceiveMetricsService } from '@modules/resource-metrics/rds/rds-gcp-network-receive-metrics.service'
import { RdsGcpDbConnectionsMetricsService } from '@modules/resource-metrics/rds/rds-gcp-db-connections-metrics.service'
import { RdsGcpFreeableMemoryMetricsService } from '@modules/resource-metrics/rds/rds-gcp-freeable-memory-metrics.service'
import { RdsGcpMemoryUtilizationMetricsService } from '@modules/resource-metrics/rds/rds-gcp-memory-utilization-metrics.service'
import { RdsGcpNetworkTransmitMetricsService } from '@modules/resource-metrics/rds/rds-gcp-network-transmit-metrics.service'
import { RdsGcpReadIopsMetricsService } from '@modules/resource-metrics/rds/rds-gcp-read-iops-metrics.service'
import { RdsGcpWriteIopsMetricsService } from '@modules/resource-metrics/rds/rds-gcp-write-iops-metrics.service'
import { RdsAzureCpuUtilizationMetricsService } from '@modules/resource-metrics/rds/rds-azure-cpu-utilization-metrics.service'
import { RdsAzureDbConnectionsMetricsService } from '@modules/resource-metrics/rds/rds-azure-db-connections-metrics.service'
import { RdsAzureReadConsumptionMetricsService } from '@modules/resource-metrics/rds/rds-azure-read-consumption-metrics.service'
import { RdsAzureWriteConsumptionMetricsService } from '@modules/resource-metrics/rds/rds-azure-write-consumption-metrics.service'
import { RdsAzureMemoryUtilizationMetricsService } from '@modules/resource-metrics/rds/rds-azure-memory-utilization-metrics.service'
import { RdsAzureNetworkReceiveMetricsService } from '@modules/resource-metrics/rds/rds-azure-network-receive-metrics.service'
import { RdsAzureNetworkTransmitMetricsService } from '@modules/resource-metrics/rds/rds-azure-network-transmit-metrics.service'
import { BigQueryService } from '@modules/data-warehouse/providers/bigquery/bigquery.service'
import { ECSCpuUtilizationMetricsService } from './ecs/ecs-cpu-utilization-metrics.service'
import { ECSMemoryUtilizationMetricsService } from './ecs/ecs-memory-utilization-metrics.service'
import { NatGatewayActiveConnectionCountMetricsService } from './nat-gateway/nat-gateway-active-connection-count-metrics.service'
import { NatGatewayBytesInFromDestinationMetricsService } from './nat-gateway/nat-gateway-bytes-in-from-destination-metrics.service'
import { NatGatewayBytesOutToDestinationMetricsService } from './nat-gateway/nat-gateway-bytes-out-to-destination-metrics.service'
import { RedshiftCpuUtilizationMetricsService } from './redshift/redshift-cpu-utilization-metrics.service'
import { RedshiftPercentageDiskSpaceUsedMetricsService } from './redshift/redshift-percentage-disk-space-used-metrics.service'
import { RedshiftReadThroughputMetricsService } from './redshift/redshift-read-throughput-metrics.service'
import { RedshiftWriteThroughputMetricsService } from './redshift/redshift-write-throughput-metrics.service'
import { GkeNodeCpuUtilizationMetricsService } from './gke/gke-node-cpu-utilization-metrics.service'
import { GkeNodeMemoryUtilizationMetricsService } from './gke/gke-node-memory-utilization-metrics.service'
import { EksNodeCpuUtilizationMetricsService } from './eks/eks-node-cpu-utilization-metrics.service'
import { EksNodeMemoryUtilizationMetricsService } from './eks/eks-node-memory-utilization-metrics.service'
import { AksNodeCpuUtilizationMetricsService } from './aks/aks-node-cpu-utilization-metrics.service'
import { AksNodeMemoryUtilizationMetricsService } from './aks/aks-node-memory-utilization-metrics.service'
import { GcpCloudStorageRequestCountMetricsService } from './cloud-storage/gcp-cloud-storage-request-count-metrics.service'
import { ElasticacheCpuUtilizationMetricsService } from './elasticache/elasticache-cpu-utilization-metrics.service'
import { ElasticacheMemoryUtilizationMetricsService } from './elasticache/elasticache-memory-utilization-metrics.service'
import { ElasticacheNetworkInMetricsService } from './elasticache/elasticache-network-in-metrics.service'
import { ElasticacheNetworkOutMetricsService } from './elasticache/elasticache-network-out-metrics.service'
import { OpensearchCpuUtilizationMetricsService } from './opensearch/opensearch-cpu-utilization-metrics.service'
import { OpensearchMemoryUtilizationMetricsService } from './opensearch/opensearch-memory-utilization-metrics.service'
import {AppServiceAzureCpuUtilizationMetricsService} from './app-service/az-app-service-cpu-utilization-metrics.service'
import {AppServiceAzureMemoryUtilizationMetricsService} from './app-service/az-app-service-memory-utilization-metrics.service'
import { AzureLoadBalancerSnatConnectionCount } from './load-balancer/azure-load-balancer-snat-connection-count.service'
import { AppServiceAwsCpuUtilizationMetricsService } from './app-service/aws-app-service-cpu-utilization-metrics.service'
import { AppServiceAwsMemoryUtilizationMetricsService } from './app-service/aws-app-service-memory-utilization-metrics.service'
import { AzureSqlCpuUtilizationMetricsService } from './azure-sql/azure-sql-cpu-utilization-metrics.service'
import { AzureSqlReadIOPSMetricsService } from './azure-sql/azure-sql-read-iops-metrics.service'
import { AzureSqlWriteIOPSMetricsService } from './azure-sql/azure-sql-write-iops-metrics.service'
import { AzureSqlConnectionSuccessfulMetricsService } from './azure-sql/azure-sql-connection-successful-metrics.service'
import { AzureSqlMemoryUtilizationMetricsService } from './azure-sql/azure-sql-memory-utilization-metrics.service'

@Module({
  imports: [
    JobInfoModule,
    RedisCacheModule,
    SecurityModule,
    QueueModule,
    ClickHouseModule,
  ],
  providers: [
    ResourceMetricsResolver,
    ResourceMetricsService,
    ResourceMetricsFactory,

    AwsCpuUtilizationMetricsService,
    AwsMemoryUsageMetricsService,
    AwsNetworkInMetricsService,
    AwsNetworkOutMetricsService,
    AwsDiskReadOpsMetricsService,
    AwsDiskWriteOpsMetricsService,
    AwsDiskReadBytesMetricsService,
    AwsDiskWriteBytesMetricsService,
    AwsVolumeReadBytesMetricsService,
    AwsVolumeWriteBytesMetricsService,
    AwsVolumeReadIOPSMetricsService,
    AwsVolumeWriteIOPSMetricsService,
    AwsVolumeReadIOPSPercentMetricsService,
    AwsVolumeWriteIOPSPercentMetricsService,
    AwsCloudFrontDistributionRequestMetricService,
    AwsCloudFrontDistributionTotalErrorRateMetricService,
    AwsCloudFrontDistribution4xxErrorRateMetricService,
    AwsCloudFrontDistribution5xxErrorRateMetricService,
    AwsCloudFrontDistributionBytesUploadedMetricService,
    AwsCloudFrontDistributionBytesDownloadedMetricService,
    AwsLoadBalancerApplicationProcessedByteMetricsService,
    AwsLoadBalancerApplicationRequestCountMetricsService,
    AwsLoadBalancerGatewayProcessedByteMetricsService,
    AwsLoadBalancerNetworkProcessedByteMetricsService,
    RDSAWSCpuUtilizationMetricsService,
    RDSAWDatabaseConnectionsMetricsService,
    RDSAWSFreeableMemoryMetricsService,
    RDSAWSMemoryUtilizationMetricsService,
    RDSAWSNetworkReceiveMetricsService,
    RDSAWSNetworkTransmitMetricsService,
    RDSAWSReadIOPSMetricsService,
    RDSAWSWriteIOPSMetricsService,
    AwsDedicatedHostCpuUtilizationMetricsService,
    AwsRoute53HealthCheckMetricsService,
    AwsDiskUsedPercentMetricsService,
    AwsDiskThroughputMetricsService,
    ECSCpuUtilizationMetricsService,
    ECSMemoryUtilizationMetricsService,
    NatGatewayActiveConnectionCountMetricsService,
    NatGatewayBytesInFromDestinationMetricsService,
    NatGatewayBytesOutToDestinationMetricsService,
    RedshiftCpuUtilizationMetricsService,
    RedshiftPercentageDiskSpaceUsedMetricsService,
    RedshiftReadThroughputMetricsService,
    RedshiftWriteThroughputMetricsService,
    EksNodeCpuUtilizationMetricsService,
    EksNodeMemoryUtilizationMetricsService,
    ElasticacheCpuUtilizationMetricsService,
    ElasticacheMemoryUtilizationMetricsService,
    ElasticacheNetworkInMetricsService,
    ElasticacheNetworkOutMetricsService,
    OpensearchCpuUtilizationMetricsService,
    OpensearchMemoryUtilizationMetricsService,

    GcpCpuUtilizationMetricsService,
    GcpNetworkInMetricsService,
    GcpNetworkOutMetricsService,
    GcpMemoryUsageService,
    GcpDiskReadBytesMetricsService,
    GcpDiskWriteBytesMetricsService,
    GcpDiskReadOpsMetricsService,
    GcpDiskWriteOpsMetricsService,
    GcpLoadBalancerRequestByteMetricsService,
    GcpLoadBalancerResponseByteMetricsService,
    GcpDiskUsedPercentMetricsService,
    GcpDiskThroughputMetricsService,
    RdsGcpCpuUtilizationMetricsService,
    RdsGcpDbConnectionsMetricsService,
    RdsGcpFreeableMemoryMetricsService,
    RdsGcpMemoryUtilizationMetricsService,
    RdsGcpNetworkReceiveMetricsService,
    RdsGcpNetworkTransmitMetricsService,
    RdsGcpReadIopsMetricsService,
    RdsGcpWriteIopsMetricsService,
    GkeNodeCpuUtilizationMetricsService,
    GkeNodeMemoryUtilizationMetricsService,
    GcpCloudStorageRequestCountMetricsService,

    AzureCpuUtilizationMetricsService,
    AzureNetworkInMetricsService,
    AzureNetworkOutMetricsService,
    AzureDiskReadBytesMetricsService,
    AzureDiskWriteBytesMetricsService,
    AzureMemoryUsageService,
    AzureDiskReadOpsMetricsService,
    AzureDiskWriteOpsMetricsService,
    AzureVolumeReadBytesMetricsService,
    AzureVolumeWriteBytesMetricsService,
    AzureVolumeReadIOPSMetricsService,
    AzureVolumeWriteIOPSMetricsService,
    AzureVolumeReadIOPSPercentMetricsService,
    AzureVolumeWriteIOPSPercentMetricsService,
    AzureLoadBalancerByteCountService,
    AzureStorageBlobAvailabilityMetricsService,
    AzureStorageBlobCapacityMetricsService,
    AzureStorageBlobContainerCountMetricsService,
    AzureStorageBlobCountMetricsService,
    AzureStorageBlobEgressMetricsService,
    AzureStorageBlobIndexCapMetricsService,
    AzureStorageBlobIngressMetricsService,
    AzureStorageBlobTransactionsMetricsService,
    AzureStorageUsedCapacityMetricsService,
    AzureAccountStorageAvailabilityMetricsService,
    AzureAccountStorageEgressMetricsService,
    AzureAccountStorageIngressMetricsService,
    AzureAccountStorageSuccessE2eLatencyMetricsService,
    AzureAccountStorageSuccessServerLatencyMetricsService,
    AzureAccountStorageTransactionsMetricsService,
    AzureDiskUsedPercentMetricsService,
    AzureThroughputMetricsService,
    RdsAzureCpuUtilizationMetricsService,
    RdsAzureDbConnectionsMetricsService,
    RdsAzureReadConsumptionMetricsService,
    RdsAzureWriteConsumptionMetricsService,
    RdsAzureMemoryUtilizationMetricsService,
    RdsAzureNetworkReceiveMetricsService,
    RdsAzureNetworkTransmitMetricsService,
    AksNodeCpuUtilizationMetricsService,
    AksNodeMemoryUtilizationMetricsService,

    HuaweiCpuUtilizationMetricsService,
    HuaweiMemoryUsageMetricsService,
    HuaweiDiskReadOpsMetricsService,
    HuaweiDiskWriteOpsMetricsService,
    HuaweiNetworkInMetricsService,
    HuaweiNetworkOutMetricsService,
    HuaweiDiskReadBytesMetricsService,
    HuaweiDiskWriteBytesMetricsService,
    HuaweiVolumeReadBytesMetricsService,
    HuaweiVolumeWriteBytesMetricsService,

    AlcCpuUtilizationMetricsService,
    AlcDiskReadOpsMetricsService,
    AlcDiskWriteOpsMetricsService,
    AlcNetworkInMetricsService,
    AlcNetworkOutMetricsService,
    AlcDiskReadBytesMetricsService,
    AlcDiskWriteBytesMetricsService,
    AlcVolumeReadBytesMetricsService,
    AlcVolumeWriteBytesMetricsService,
    AlcMemoryUsageMetricsService,
    AlcRIUtilizationMetricsService,
    AlcRICoverageMetricsService,
    AlcLoadBalancerInService,
    AlcLoadBalancerOutService,
    AlcOSSUserStorageUltilizationMetricsService,
    AlcOSSBucketStorageUltilizationMetricsService,
    AlcOSSBucketInternetOutboundMetricsService,
    // AlcOSSUserInternetInboundMetricsService,
    // AlcOSSUserInternetOutboundMetricsService,
    AlcOSSUserInternetTXMetricsService,

    TccCpuUtilizationMetricsService,
    TccMemoryUsageService,
    TccNetworkInMetricsService,
    TccNetworkOutMetricsService,
    TccDiskReadBytesMetricsService,
    TccDiskWriteBytesMetricsService,
    TccDiskReadOpsMetricsService,
    TccDiskWriteOpsMetricsService,
    TccVolumeReadBytesMetricsService,
    TccVolumeWriteBytesMetricsService,
    TccLoadBalancerPublicTrafficInMetricsService,
    TccLoadBalancerPublicTrafficOutMetricsService,

    AwsS3BucketMetricsService,
    AwsS3SizeByteMetricsService,
    AwsS3GetRequestMetricsService,
    AwsS3PutRequestMetricsService,
    DynamoDBSuccessfulRequestLatencyMetricsService,
    DynamoDBDynamoDBConsumedReadCapacityUnitsMetricsService,
    DynamoDBConsumedWriteCapacityUnitsMetricsService,
    DynamoDBReadThrottleEventsMetricsService,
    DynamoDBWriteThrottleEventsMetricsService,
    DynamoDBUsageReadCapacityMetricsService,
    DynamoDBUsageWriteCapacityMetricsService,

    BigQueryService,
    AppServiceAzureCpuUtilizationMetricsService,
    AppServiceAzureMemoryUtilizationMetricsService,
    AzureLoadBalancerSnatConnectionCount,
    AppServiceAwsCpuUtilizationMetricsService,
    AppServiceAwsMemoryUtilizationMetricsService,
    AzureSqlCpuUtilizationMetricsService,
    AzureSqlReadIOPSMetricsService,
    AzureSqlWriteIOPSMetricsService,
    AzureSqlConnectionSuccessfulMetricsService,
    AzureSqlMemoryUtilizationMetricsService,
  ],
  exports: [ResourceMetricsService],
})
export class ResourceMetricsModule {}
