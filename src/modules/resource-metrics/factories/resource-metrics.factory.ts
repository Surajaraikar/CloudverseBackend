import { Injectable, Logger } from '@nestjs/common'
import { ISyncFactory } from '../../base/sync-factory.interface'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { AwsCpuUtilizationMetricsService } from '../cpu-utilization/aws-cpu-utilization-metrics.service'
import { GcpCpuUtilizationMetricsService } from '../cpu-utilization/gcp-cpu-utilization-metrics.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AzureCpuUtilizationMetricsService } from '../cpu-utilization/azure-cpu-utilization-metrics.service'
import { AwsNetworkInMetricsService } from '../network-in/aws-network-in-metrics.service'
import { AwsNetworkOutMetricsService } from '../network-out/aws-network-out-metrics.service'
import { AzureNetworkInMetricsService } from '../network-in/azure-network-in-metrics.service'
import { AzureNetworkOutMetricsService } from '../network-out/azure-cpu-utilization-metrics.service'
import { GcpNetworkInMetricsService } from '../network-in/gcp-network-in-metrics.service'
import { GcpNetworkOutMetricsService } from '../network-out/gcp-network-out-metrics.service'
import { GcpMemoryUsageService } from '../memory-usage/gcp-memory-usage.service'
import { AwsDiskReadOpsMetricsService } from '../disk-read-ops/aws-disk-read-ops-metrics.service'
import { AwsDiskWriteOpsMetricsService } from '../disk-write-ops/aws-disk-write-ops-metrics.service'
import { HuaweiCpuUtilizationMetricsService } from '../cpu-utilization/huawei-cpu-utilization-metrics.service'
import { AlcCpuUtilizationMetricsService } from '../cpu-utilization/alc-cpu-utilization-metrics.service'
import { AlcDiskReadOpsMetricsService } from '../disk-read-ops/alc-disk-read-ops-metrics.service'
import { AlcDiskWriteOpsMetricsService } from '../disk-write-ops/alc-disk-write-ops-metrics.service'
import { AlcNetworkInMetricsService } from '../network-in/alc-network-in-metrics.service'
import { AlcNetworkOutMetricsService } from '../network-out/alc-network-out-metrics.service'
import { AwsDiskReadBytesMetricsService } from '../disk-read-bytes/aws-disk-read-bytes-metrics.service'
import { AwsDiskWriteBytesMetricsService } from '../disk-write-bytes/aws-disk-write-bytes-metrics.service'
import { AlcDiskReadBytesMetricsService } from '../disk-read-bytes/alc-disk-read-bytes-metrics.service'
import { AlcDiskWriteBytesMetricsService } from '../disk-write-bytes/alc-disk-write-bytes-metrics.service'
import { AlcVolumeReadBytesMetricsService } from '../volume-read-bytes/alc-volume-read-bytes-metrics.service'
import { AlcVolumeWriteBytesMetricsService } from '../volume-write-bytes/alc-volume-write-bytes-metrics.service'
import { AwsVolumeReadBytesMetricsService } from '@modules/resource-metrics/volume-read-bytes/aws-volume-read-bytes-metrics.service'
import { AwsVolumeWriteBytesMetricsService } from '@modules/resource-metrics/volume-write-bytes/aws-volume-write-bytes-metrics.service'
import { GcpDiskReadBytesMetricsService } from '@modules/resource-metrics/disk-read-bytes/gcp-disk-read-bytes-metrics.service'
import { GcpDiskWriteBytesMetricsService } from '../disk-write-bytes/gcp-disk-write-bytes-metrics.service'
import { GcpDiskReadOpsMetricsService } from '@modules/resource-metrics/disk-read-ops/gcp-disk-read-ops-metrics.service'
import { GcpDiskWriteOpsMetricsService } from '@modules/resource-metrics/disk-write-ops/gcp-disk-write-ops-metrics.service'
import { HuaweiMemoryUsageMetricsService } from '@modules/resource-metrics/memory-usage/huawei-memory-usage-metrics.service'
import { HuaweiDiskReadOpsMetricsService } from '@modules/resource-metrics/disk-read-ops/huawei-disk-read-ops-metrics.service'
import { HuaweiDiskWriteOpsMetricsService } from '@modules/resource-metrics/disk-write-ops/huawei-disk-write-ops-metrics.service'
import { HuaweiDiskWriteBytesMetricsService } from '@modules/resource-metrics/disk-write-bytes/huawei-disk-write-bytes-metrics.service'
import { HuaweiDiskReadBytesMetricsService } from '@modules/resource-metrics/disk-read-bytes/huawei-disk-read-bytes-metrics.service'
import { HuaweiVolumeReadBytesMetricsService } from '@modules/resource-metrics/volume-read-bytes/huawei-volume-read-bytes-metrics.service'
import { HuaweiVolumeWriteBytesMetricsService } from '@modules/resource-metrics/volume-write-bytes/huawei-volume-write-bytes-metrics.service'
import { HuaweiNetworkOutMetricsService } from '@modules/resource-metrics/network-out/huawei-network-out-metrics.service'
import { HuaweiNetworkInMetricsService } from '@modules/resource-metrics/network-in/huawei-network-in-metrics.service'
import { TccCpuUtilizationMetricsService } from '@modules/resource-metrics/cpu-utilization/tcc-cpu-utilization-metrics.service'
import { TccMemoryUsageService } from '@modules/resource-metrics/memory-usage/tcc-memory-usage.service'
import { TccNetworkInMetricsService } from '@modules/resource-metrics/network-in/tcc-network-in-metrics.service'
import { TccNetworkOutMetricsService } from '@modules/resource-metrics/network-out/tcc-network-out-metrics.service'
import { AlcMemoryUsageMetricsService } from '../memory-usage/alc-memory-usage.service'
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
import { AlcRIUtilizationMetricsService } from '../RI-utilization/alc-ri-utilization-metrics.service'
import { AlcRICoverageMetricsService } from '../RI-coverage/alc-ri-coverage-metrics.service'
import { AlcLoadBalancerOutService } from '../load-balancer/alc-load-balancer-traffic-out.service'
import { AlcLoadBalancerInService } from '../load-balancer/alc-load-balancer-traffic-in.service'
import { AwsS3BucketMetricsService } from '../S3-bucket/aws-s3-bucket-metrics.service'
import { AlcOSSUserStorageUltilizationMetricsService } from '../object-storage/alc-oss-user-storage-ultilization-metric.service'
import { AlcOSSBucketStorageUltilizationMetricsService } from '../object-storage/alc-oss-bucket-storage-ultilization-metric.service'
import { AlcOSSBucketInternetOutboundMetricsService } from '../object-storage/alc-oss-bucket-internet-outbound-metric.service'
// import { AlcOSSUserInternetInboundMetricsService } from '../object-storage/alc-oss-user-internet-inboud-metric.service'
// import { AlcOSSUserInternetOutboundMetricsService } from '../object-storage/alc-oss-user-internet-outboud-metric.service'
import { AlcOSSUserInternetTXMetricsService } from '../object-storage/alc-oss-user-internet-TX-metric.service'
import { DynamoDBSuccessfulRequestLatencyMetricsService } from '../dynamo-db/aws-dynamo-db-successfull-request-latency-metrics.service'
import { DynamoDBDynamoDBConsumedReadCapacityUnitsMetricsService } from '../dynamo-db/aws-dynamo-db-consumed-read-capacity-units-metrics.service'
import { DynamoDBConsumedWriteCapacityUnitsMetricsService } from '../dynamo-db/aws-dynamo-db-consumed-write-capacity-units-metrics.service'
import { DynamoDBReadThrottleEventsMetricsService } from '../dynamo-db/aws-dynamo-db-read-throttle-events-metrics.service'
import { DynamoDBWriteThrottleEventsMetricsService } from '../dynamo-db/aws-dynamo-db-write-throttle-events-metrics.service'
import { AwsCloudFrontDistributionRequestMetricService } from '../cloudfront-metrics/cloudfront-distribution-request/aws-cloudfront-distribution-request-metric.service'
import { AwsCloudFrontDistributionTotalErrorRateMetricService } from '../cloudfront-metrics/cloudfront-distribution-total-error-rate/aws-cloudfront-distribution-total-error-rate-metric.service'
import { AwsCloudFrontDistributionBytesUploadedMetricService } from '../cloudfront-metrics/cloudfront-distribution-bytes-uploaded/aws-cloudfront-distribution-bytes-uploaded-metric.service'
import { AwsCloudFrontDistributionBytesDownloadedMetricService } from '../cloudfront-metrics/cloudfront-distribution-bytes-downloaded/aws-cloudfront-distribution-bytes-downloaded-metric.service'
import { AwsCloudFrontDistribution4xxErrorRateMetricService } from '../cloudfront-metrics/cloudfront-distribution-4xx-error-rate/aws-cloudfront-distribution-4xx-error-rate-metric.service'
import { AwsCloudFrontDistribution5xxErrorRateMetricService } from '../cloudfront-metrics/cloudfront-distribution-5xx-error-rate/aws-cloudfront-distribution-5xx-error-rate-metric.service'
import { AwsLoadBalancerApplicationProcessedByteMetricsService } from '../load-balancer/aws-load-balancer-application-processed-byte.service'
import { AwsLoadBalancerGatewayProcessedByteMetricsService } from '../load-balancer/aws-load-balancer-gateway-processed-byte.service'
import { AwsLoadBalancerNetworkProcessedByteMetricsService } from '../load-balancer/aws-load-balancer-network-processed-byte.service'
import { AzureLoadBalancerByteCountService } from '../load-balancer/azure-load-balancer-byte-count.service'
import { RDSAWSCpuUtilizationMetricsService } from '../rds/rds-aws-cpu-utilization-metrics.service'
import { RDSAWDatabaseConnectionsMetricsService } from '../rds/rds-aws-db-connections-metrics.service'
import { RDSAWSFreeableMemoryMetricsService } from '../rds/rds-aws-freeable-memory-metrics.service'
import { RDSAWSMemoryUtilizationMetricsService } from '../rds/rds-aws-memory-utilization-metrics.service'
import { RDSAWSNetworkReceiveMetricsService } from '../rds/rds-aws-network-receive-metrics.service'
import { RDSAWSNetworkTransmitMetricsService } from '../rds/rds-aws-network-transmit-metrics.service'
import { RDSAWSReadIOPSMetricsService } from '../rds/rds-aws-read-iops-metrics.service'
import { RDSAWSWriteIOPSMetricsService } from '../rds/rds-aws-write-iops-metrics.service'
import { ECSCpuUtilizationMetricsService } from '../ecs/ecs-cpu-utilization-metrics.service'
import { ECSMemoryUtilizationMetricsService } from '../ecs/ecs-memory-utilization-metrics.service'
import { AwsLoadBalancerApplicationRequestCountMetricsService } from '../load-balancer/aws-load-balancer-application-request-count.service'
import { DynamoDBUsageReadCapacityMetricsService } from '../dynamo-db/aws-dynamo-db-usage-read-capacity-metrics.service'
import { DynamoDBUsageWriteCapacityMetricsService } from '../dynamo-db/aws-dynamo-db-usage-write-capacity-metrics.service'
import { GcpLoadBalancerRequestByteMetricsService } from '../load-balancer/gcp-load-balancer-request-byte.service'
import { GcpLoadBalancerResponseByteMetricsService } from '../load-balancer/gcp-load-balancer-response-byte.service'
import { AwsDedicatedHostCpuUtilizationMetricsService } from '../host/aws-dedicated-host-cpu-utilization.service'
import { AwsRoute53HealthCheckMetricsService } from '../domain/aws-route-53-health-check-metrics.service'
import { AwsVolumeReadIOPSMetricsService } from '../volume-read-iops/aws-volume-read-iops-metrics.service'
import { AwsVolumeWriteIOPSMetricsService } from '../volume-write-iops/aws-volume-write-iops-metrics.service'
import { AzureVolumeReadIOPSMetricsService } from '../volume-read-iops/azure-volume-read-iops-metrics.service'
import { AzureVolumeWriteIOPSMetricsService } from '../volume-write-iops/azure-volume-write-iops-metrics.service'
import { AwsVolumeReadIOPSPercentMetricsService } from '../volume-read-iops/aws-volume-read-iops-percent-metrics.service'
import { AwsVolumeWriteIOPSPercentMetricsService } from '../volume-write-iops/aws-volume-write-iops-percent-metrics.service'
import { AzureVolumeReadIOPSPercentMetricsService } from '../volume-read-iops/azure-volume-read-iops-percent-metrics.service'
import { AzureVolumeWriteIOPSPercentMetricsService } from '../volume-write-iops/azure-volume-write-iops-percent-metrics.service'
import { AwsS3GetRequestMetricsService } from '../S3-bucket/aws-s3-get-request-metrics.service'
import { AwsS3PutRequestMetricsService } from '../S3-bucket/aws-s3-put-request-metrics.service'
import { AwsS3SizeByteMetricsService } from '../S3-bucket/aws-s3-size-byte.service'
import { AzureStorageBlobAvailabilityMetricsService } from '../blob-storage/azure-storage-blob-availability-metrics.service'
import { AzureStorageBlobCapacityMetricsService } from '../blob-storage/azure-storage-blob-capacity-metrics.service'
import { AzureStorageBlobContainerCountMetricsService } from '../blob-storage/azure-storage-blob-container-count-metrics.service'
import { AzureStorageBlobCountMetricsService } from '../blob-storage/azure-storage-blob-count-metrics.service'
import { AzureStorageBlobEgressMetricsService } from '../blob-storage/azure-storage-blob-egress-metrics.service'
import { AzureStorageBlobIndexCapMetricsService } from '../blob-storage/azure-storage-blob-index-cap-metrics.service'
import { AzureStorageBlobIngressMetricsService } from '../blob-storage/azure-storage-blob-ingress-metrics.service'
import { AzureStorageBlobTransactionsMetricsService } from '../blob-storage/azure-storage-blob-transactions-metrics.service'
import { AzureStorageUsedCapacityMetricsService } from '../azure-account-storage/azure-storage-used-capacity-metrics.service'
import { AzureAccountStorageAvailabilityMetricsService } from '../azure-account-storage/azure-account-storage-availability-metrics.service'
import { AzureAccountStorageEgressMetricsService } from '../azure-account-storage/azure-account-storage-egress-metrics.service'
import { AzureAccountStorageIngressMetricsService } from '../azure-account-storage/azure-account-storage-ingress-metrics.service'
import { AzureAccountStorageSuccessE2eLatencyMetricsService } from '../azure-account-storage/azure-account-storage-success-e2e-latency-metrics.service'
import { AzureAccountStorageSuccessServerLatencyMetricsService } from '../azure-account-storage/azure-account-storage-success-server-latency-metrics.service'
import { AzureAccountStorageTransactionsMetricsService } from '../azure-account-storage/azure-account-storage-transactions-metrics.service'
import { AwsDiskUsedPercentMetricsService } from '../disk-used-percent/aws-disk-used-percent-metrics.service'
import { AwsDiskThroughputMetricsService } from '../disk-throughput/aws-disk-throughput-metrics.service'
import { AzureDiskUsedPercentMetricsService } from '../disk-used-percent/azure-disk-used-percent-metrics.service'
import { AzureThroughputMetricsService } from '../disk-throughput/azure-disk-throughput-metrics.service'
import { GcpDiskUsedPercentMetricsService } from '../disk-used-percent/gcp-disk-used-percent-metrics.service'
import { GcpDiskThroughputMetricsService } from '../disk-throughput/gcp-disk-throughput-metrics.service'
import { AwsMemoryUsageMetricsService } from '../memory-usage/aws-memory-usage-metrics.service'
import { RdsGcpCpuUtilizationMetricsService } from '@modules/resource-metrics/rds/rds-gcp-cpu-utilization-metrics.service'
import { RdsGcpDbConnectionsMetricsService } from '@modules/resource-metrics/rds/rds-gcp-db-connections-metrics.service'
import { RdsGcpFreeableMemoryMetricsService } from '@modules/resource-metrics/rds/rds-gcp-freeable-memory-metrics.service'
import { RdsGcpMemoryUtilizationMetricsService } from '@modules/resource-metrics/rds/rds-gcp-memory-utilization-metrics.service'
import { RdsGcpNetworkReceiveMetricsService } from '@modules/resource-metrics/rds/rds-gcp-network-receive-metrics.service'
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
import { NatGatewayActiveConnectionCountMetricsService } from '../nat-gateway/nat-gateway-active-connection-count-metrics.service'
import { NatGatewayBytesInFromDestinationMetricsService } from '../nat-gateway/nat-gateway-bytes-in-from-destination-metrics.service'
import { NatGatewayBytesOutToDestinationMetricsService } from '../nat-gateway/nat-gateway-bytes-out-to-destination-metrics.service'
import { RedshiftCpuUtilizationMetricsService } from '../redshift/redshift-cpu-utilization-metrics.service'
import { RedshiftPercentageDiskSpaceUsedMetricsService } from '../redshift/redshift-percentage-disk-space-used-metrics.service'
import { RedshiftReadThroughputMetricsService } from '../redshift/redshift-read-throughput-metrics.service'
import { RedshiftWriteThroughputMetricsService } from '../redshift/redshift-write-throughput-metrics.service'
import { GkeNodeCpuUtilizationMetricsService } from '../gke/gke-node-cpu-utilization-metrics.service'
import { GkeNodeMemoryUtilizationMetricsService } from '../gke/gke-node-memory-utilization-metrics.service'
import { EksNodeCpuUtilizationMetricsService } from '../eks/eks-node-cpu-utilization-metrics.service'
import { EksNodeMemoryUtilizationMetricsService } from '../eks/eks-node-memory-utilization-metrics.service'
import { AksNodeCpuUtilizationMetricsService } from '../aks/aks-node-cpu-utilization-metrics.service'
import { AksNodeMemoryUtilizationMetricsService } from '../aks/aks-node-memory-utilization-metrics.service'
import { GcpCloudStorageRequestCountMetricsService } from '../cloud-storage/gcp-cloud-storage-request-count-metrics.service'
import { ElasticacheCpuUtilizationMetricsService } from '../elasticache/elasticache-cpu-utilization-metrics.service'
import { ElasticacheMemoryUtilizationMetricsService } from '../elasticache/elasticache-memory-utilization-metrics.service'
import { ElasticacheNetworkInMetricsService } from '../elasticache/elasticache-network-in-metrics.service'
import { ElasticacheNetworkOutMetricsService } from '../elasticache/elasticache-network-out-metrics.service'
import { OpensearchCpuUtilizationMetricsService } from '../opensearch/opensearch-cpu-utilization-metrics.service'
import { OpensearchMemoryUtilizationMetricsService } from '../opensearch/opensearch-memory-utilization-metrics.service'
import {AppServiceAzureCpuUtilizationMetricsService} from '../app-service/az-app-service-cpu-utilization-metrics.service'
import {AppServiceAzureMemoryUtilizationMetricsService} from '../app-service/az-app-service-memory-utilization-metrics.service'
import {AzureLoadBalancerSnatConnectionCount} from '../load-balancer/azure-load-balancer-snat-connection-count.service'
import { AppServiceAwsCpuUtilizationMetricsService } from '../app-service/aws-app-service-cpu-utilization-metrics.service'
import { AppServiceAwsMemoryUtilizationMetricsService } from '../app-service/aws-app-service-memory-utilization-metrics.service'
import { AzureSqlCpuUtilizationMetricsService } from '../azure-sql/azure-sql-cpu-utilization-metrics.service'
import { AzureSqlReadIOPSMetricsService } from '../azure-sql/azure-sql-read-iops-metrics.service'
import { AzureSqlWriteIOPSMetricsService } from '../azure-sql/azure-sql-write-iops-metrics.service'
import { AzureSqlConnectionSuccessfulMetricsService } from '../azure-sql/azure-sql-connection-successful-metrics.service'
import { AzureSqlMemoryUtilizationMetricsService } from '../azure-sql/azure-sql-memory-utilization-metrics.service'

@Injectable()
export class ResourceMetricsFactory implements ISyncFactory {
  constructor(
    private awsCpuUtilization: AwsCpuUtilizationMetricsService,
    private awsNetworkIn: AwsNetworkInMetricsService,
    private awsNetworkOut: AwsNetworkOutMetricsService,
    private awsMemoryUsage: AwsMemoryUsageMetricsService,
    private awsDiskReadOps: AwsDiskReadOpsMetricsService,
    private awsDiskWriteOps: AwsDiskWriteOpsMetricsService,
    private awsDiskReadBytes: AwsDiskReadBytesMetricsService,
    private awsDiskWriteBytes: AwsDiskWriteBytesMetricsService,
    private awsVolumeReadBytes: AwsVolumeReadBytesMetricsService,
    private awsVolumeWriteBytes: AwsVolumeWriteBytesMetricsService,
    private awsVolumeReadIOPS: AwsVolumeReadIOPSMetricsService,
    private awsVolumeWriteIOPS: AwsVolumeWriteIOPSMetricsService,
    private awsVolumeReadIOPSPercent: AwsVolumeReadIOPSPercentMetricsService,
    private awsVolumeWriteIOPSPercent: AwsVolumeWriteIOPSPercentMetricsService,
    private awsCloudFrontDistributionRequest: AwsCloudFrontDistributionRequestMetricService,
    private awsCloudFrontDistributionTotalErrorRateMetricService: AwsCloudFrontDistributionTotalErrorRateMetricService,
    private awsCloudFrontDistributionBytesUploadedMetricService: AwsCloudFrontDistributionBytesUploadedMetricService,
    private awsCloudFrontDistributionBytesDownloadedMetricService: AwsCloudFrontDistributionBytesDownloadedMetricService,
    private awsCloudFrontDistribution4xxErrorRateMetricService: AwsCloudFrontDistribution4xxErrorRateMetricService,
    private awsCloudFrontDistribution5xxErrorRateMetricService: AwsCloudFrontDistribution5xxErrorRateMetricService,
    private awsLoadBalancerApplicationProcessedByteMetricsService: AwsLoadBalancerApplicationProcessedByteMetricsService,
    private awsLoadBalancerApplicationRequestCountMetricsService: AwsLoadBalancerApplicationRequestCountMetricsService,
    private awsLoadBalancerGatewayProcessedByteMetricsService: AwsLoadBalancerGatewayProcessedByteMetricsService,
    private awsLoadBalancerNetworkProcessedByteMetricsService: AwsLoadBalancerNetworkProcessedByteMetricsService,
    private rdsAWSCpuUtilizationMetricsService: RDSAWSCpuUtilizationMetricsService,
    private rdsAWDatabaseConnectionsMetricsService: RDSAWDatabaseConnectionsMetricsService,
    private rdsAWSFreeableMemoryMetricsService: RDSAWSFreeableMemoryMetricsService,
    private rdsAWSMemoryUtilizationMetricsService: RDSAWSMemoryUtilizationMetricsService,
    private rdsAWSNetworkReceiveMetricsService: RDSAWSNetworkReceiveMetricsService,
    private rdsAWSNetworkTransmitMetricsService: RDSAWSNetworkTransmitMetricsService,
    private rdsAWSReadIOPSMetricsService: RDSAWSReadIOPSMetricsService,
    private rdsAWSWriteIOPSMetricsService: RDSAWSWriteIOPSMetricsService,
    private awsDedicatedHostCpuUtilizationMetricsService: AwsDedicatedHostCpuUtilizationMetricsService,
    private awsRoute53HealthCheckMetricsService: AwsRoute53HealthCheckMetricsService,
    private awsDiskUsedPercentMetricsService: AwsDiskUsedPercentMetricsService,
    private awsDiskThroughputMetricsService: AwsDiskThroughputMetricsService,
    private ecsCpuUtilizationMetricsService: ECSCpuUtilizationMetricsService,
    private ecsMemoryUtilizationMetricsService: ECSMemoryUtilizationMetricsService,
    private natGatewayActiveConnectionCountMetricsService: NatGatewayActiveConnectionCountMetricsService,
    private natGatewayBytesInFromDestinationMetricsService: NatGatewayBytesInFromDestinationMetricsService,
    private natGatewayBytesOutToDestinationMetricsService: NatGatewayBytesOutToDestinationMetricsService,
    private redshiftCpuUtilizationMetricsService: RedshiftCpuUtilizationMetricsService,
    private redshiftPercentageDiskSpaceUsedMetricsService: RedshiftPercentageDiskSpaceUsedMetricsService,
    private redshiftReadThroughputMetricsService: RedshiftReadThroughputMetricsService,
    private redshiftWriteThroughputMetricsService: RedshiftWriteThroughputMetricsService,
    private eksNodeCpuUtilizationMetricsService: EksNodeCpuUtilizationMetricsService,
    private eksNodeMemoryUtilizationMetricsService: EksNodeMemoryUtilizationMetricsService,
    private elasticacheCpuUtilizationMetricsService: ElasticacheCpuUtilizationMetricsService,
    private elasticacheMemoryUtilizationMetricsService: ElasticacheMemoryUtilizationMetricsService,
    private elasticacheNetworkInMetricsService: ElasticacheNetworkInMetricsService,
    private elasticacheNetworkOutMetricsService: ElasticacheNetworkOutMetricsService,
    private opensearchCpuUtilizationMetricsService: OpensearchCpuUtilizationMetricsService,
    private opensearchMemoryUtilizationMetricsService: OpensearchMemoryUtilizationMetricsService,

    private gcpCpuUtilization: GcpCpuUtilizationMetricsService,
    private gcpNetworkIn: GcpNetworkInMetricsService,
    private gcpNetworkOut: GcpNetworkOutMetricsService,
    private gcpMemoryUsage: GcpMemoryUsageService,
    private gcpDiskReadBytes: GcpDiskReadBytesMetricsService,
    private gcpDiskWriteBytes: GcpDiskWriteBytesMetricsService,
    private gcpDiskReadOps: GcpDiskReadOpsMetricsService,
    private gcpDiskWriteOps: GcpDiskWriteOpsMetricsService,
    private gcpLoadBalancerRequestByte: GcpLoadBalancerRequestByteMetricsService,
    private gcpLoadBalancerResponseByte: GcpLoadBalancerResponseByteMetricsService,
    private gcpDiskUsedPercentMetricsService: GcpDiskUsedPercentMetricsService,
    private gcpDiskThroughputMetricsService: GcpDiskThroughputMetricsService,
    private rdsGcpCpuUtilizationMetricsService: RdsGcpCpuUtilizationMetricsService,
    private rdsGcpDbConnectionsMetricsService: RdsGcpDbConnectionsMetricsService,
    private rdsGcpFreeableMemoryMetricsService: RdsGcpFreeableMemoryMetricsService,
    private rdsGcpMemoryUtilizationMetricsService: RdsGcpMemoryUtilizationMetricsService,
    private rdsGcpNetworkReceiveMetricsService: RdsGcpNetworkReceiveMetricsService,
    private rdsGcpNetworkTransmitMetricsService: RdsGcpNetworkTransmitMetricsService,
    private rdsGcpReadIopsMetricsService: RdsGcpReadIopsMetricsService,
    private rdsGcpWriteIopsMetricsService: RdsGcpWriteIopsMetricsService,
    private gkeNodeCpuUtilizationMetricsService: GkeNodeCpuUtilizationMetricsService,
    private gkeNodeMemoryUtilizationMetricsService: GkeNodeMemoryUtilizationMetricsService,
    private gcpCloudStorageRequestCountMetricsService: GcpCloudStorageRequestCountMetricsService,

    private azureCpuUtilization: AzureCpuUtilizationMetricsService,
    private azureNetworkIn: AzureNetworkInMetricsService,
    private azureNetworkOut: AzureNetworkOutMetricsService,
    private azureDiskReadBytes: AzureDiskReadBytesMetricsService,
    private azureDiskWriteBytes: AzureDiskWriteBytesMetricsService,
    private azureMemoryUsage: AzureMemoryUsageService,
    private azureDiskReadOps: AzureDiskReadOpsMetricsService,
    private azureDiskWriteOps: AzureDiskWriteOpsMetricsService,
    private azureVolumeReadBytes: AzureVolumeReadBytesMetricsService,
    private azureVolumeWriteBytes: AzureVolumeWriteBytesMetricsService,
    private azureVolumeReadIOPS: AzureVolumeReadIOPSMetricsService,
    private azureVolumeWriteIOPS: AzureVolumeWriteIOPSMetricsService,
    private azureVolumeReadIOPSPercent: AzureVolumeReadIOPSPercentMetricsService,
    private azureVolumeWriteIOPSPercent: AzureVolumeWriteIOPSPercentMetricsService,
    private azureLoadBalancerByteCountService: AzureLoadBalancerByteCountService,
    private azureDiskUsedPercentMetricsService: AzureDiskUsedPercentMetricsService,
    private azureThroughputMetricsService: AzureThroughputMetricsService,
    private rdsAzureCpuUtilizationMetricsService: RdsAzureCpuUtilizationMetricsService,
    private rdsAzureDbConnectionsMetricsService: RdsAzureDbConnectionsMetricsService,
    private rdsAzureReadConsumptionMetricsService: RdsAzureReadConsumptionMetricsService,
    private rdsAzureWriteConsumptionMetricsService: RdsAzureWriteConsumptionMetricsService,
    private rdsAzureMemoryUtilizationMetricsService: RdsAzureMemoryUtilizationMetricsService,
    private rdsAzureNetworkReceiveMetricsService: RdsAzureNetworkReceiveMetricsService,
    private rdsAzureNetworkTransmitMetricsService: RdsAzureNetworkTransmitMetricsService,
    private aksNodeCpuUtilizationMetricsService: AksNodeCpuUtilizationMetricsService,
    private aksNodeMemoryUtilizationMetricsService: AksNodeMemoryUtilizationMetricsService,

    private huaweiCpuUtilization: HuaweiCpuUtilizationMetricsService,
    private huaweiMemoryUsage: HuaweiMemoryUsageMetricsService,
    private huaweiDiskReadOps: HuaweiDiskReadOpsMetricsService,
    private huaweiDiskWriteOps: HuaweiDiskWriteOpsMetricsService,
    private huaweiNetworkIn: HuaweiNetworkInMetricsService,
    private huaweiNetworkOut: HuaweiNetworkOutMetricsService,
    private huaweiDiskReadBytes: HuaweiDiskReadBytesMetricsService,
    private huaweiDiskWriteBytes: HuaweiDiskWriteBytesMetricsService,
    private huaweiVolumeReadBytes: HuaweiVolumeReadBytesMetricsService,
    private huaweiVolumeWriteBytes: HuaweiVolumeWriteBytesMetricsService,

    private alcCpuUtilization: AlcCpuUtilizationMetricsService,
    private alcDiskReadOps: AlcDiskReadOpsMetricsService,
    private alcDiskWriteOps: AlcDiskWriteOpsMetricsService,
    private alcNetworkIn: AlcNetworkInMetricsService,
    private alcNetworkOut: AlcNetworkOutMetricsService,
    private alcDiskReadBytes: AlcDiskReadBytesMetricsService,
    private alcDiskWriteBytes: AlcDiskWriteBytesMetricsService,
    private alcVolumeReadBytes: AlcVolumeReadBytesMetricsService,
    private alcVolumeWriteBytes: AlcVolumeWriteBytesMetricsService,
    private alcMemoryUsage: AlcMemoryUsageMetricsService,
    private alcRIUtilization: AlcRIUtilizationMetricsService,
    private alcRICoverage: AlcRICoverageMetricsService,
    private alcLoadBalancerIn: AlcLoadBalancerInService,
    private alcLoadBalancerOut: AlcLoadBalancerOutService,
    private alcOSSUserStorageUltilizationMetricsService: AlcOSSUserStorageUltilizationMetricsService,
    private alcOSSBucketStorageUltilizationMetricsService: AlcOSSBucketStorageUltilizationMetricsService,
    private alcOSSBucketInternetOutboundMetricsService: AlcOSSBucketInternetOutboundMetricsService,
    // private alcOSSUserInternetInboundMetricsService: AlcOSSUserInternetInboundMetricsService,
    // private alcOSSUserInternetOutboundMetricsService: AlcOSSUserInternetOutboundMetricsService,
    private alcOSSUserInternetTXMetricsService: AlcOSSUserInternetTXMetricsService,

    private tccCpuUtilization: TccCpuUtilizationMetricsService,
    private tccMemoryUsageService: TccMemoryUsageService,
    private tccNetworkIn: TccNetworkInMetricsService,
    private tccNetworkOut: TccNetworkOutMetricsService,
    private tccDiskReadBytes: TccDiskReadBytesMetricsService,
    private tccDiskWriteBytes: TccDiskWriteBytesMetricsService,
    private tccDiskReadOps: TccDiskReadOpsMetricsService,
    private tccDiskWriteOps: TccDiskWriteOpsMetricsService,
    private tccVolumeReadBytes: TccVolumeReadBytesMetricsService,
    private tccVolumeWriteBytes: TccVolumeWriteBytesMetricsService,
    private tccLoadBalancerPublicTrafficInService: TccLoadBalancerPublicTrafficInMetricsService,
    private tccLoadBalancerPublicTrafficOutService: TccLoadBalancerPublicTrafficOutMetricsService,
    private awsS3BucketMetricsService: AwsS3BucketMetricsService,
    private awsS3SizeByteMetricsService: AwsS3SizeByteMetricsService,
    private awsS3GetRequestMetricsService: AwsS3GetRequestMetricsService,
    private awsS3PutRequestMetricsService: AwsS3PutRequestMetricsService,
    private dynamoDBSuccessfulRequestLatencyMetricsService: DynamoDBSuccessfulRequestLatencyMetricsService,
    private dynamoDBDynamoDBConsumedReadCapacityUnitsMetricsService: DynamoDBDynamoDBConsumedReadCapacityUnitsMetricsService,
    private dynamoDBConsumedWriteCapacityUnitsMetricsService: DynamoDBConsumedWriteCapacityUnitsMetricsService,
    private dynamoDBReadThrottleEventsMetricsService: DynamoDBReadThrottleEventsMetricsService,
    private dynamoDBWriteThrottleEventsMetricsService: DynamoDBWriteThrottleEventsMetricsService,
    private dynamoDBUsageReadCapacityMetricsService: DynamoDBUsageReadCapacityMetricsService,
    private dynamoDBUsageWriteCapacityMetricsService: DynamoDBUsageWriteCapacityMetricsService,
    private azureStorageBlobAvailabilityMetricsService: AzureStorageBlobAvailabilityMetricsService,
    private azureStorageBlobCapacityMetricsService: AzureStorageBlobCapacityMetricsService,
    private azureStorageBlobContainerCountMetricsService: AzureStorageBlobContainerCountMetricsService,
    private azureStorageBlobCountMetricsService: AzureStorageBlobCountMetricsService,
    private azureStorageBlobEgressMetricsService: AzureStorageBlobEgressMetricsService,
    private azureStorageBlobIndexCapMetricsService: AzureStorageBlobIndexCapMetricsService,
    private azureStorageBlobIngressMetricsService: AzureStorageBlobIngressMetricsService,
    private azureStorageBlobTransactionsMetricsService: AzureStorageBlobTransactionsMetricsService,
    private azureStorageUsedCapacityMetricsService: AzureStorageUsedCapacityMetricsService,
    private azureAccountStorageAvailabilityMetricsService: AzureAccountStorageAvailabilityMetricsService,
    private azureAccountStorageEgressMetricsService: AzureAccountStorageEgressMetricsService,
    private azureAccountStorageIngressMetricsService: AzureAccountStorageIngressMetricsService,
    private azureAccountStorageSuccessE2eLatencyMetricsService: AzureAccountStorageSuccessE2eLatencyMetricsService,
    private azureAccountStorageSuccessServerLatencyMetricsService: AzureAccountStorageSuccessServerLatencyMetricsService,
    private azureAccountStorageTransactionsMetricsService: AzureAccountStorageTransactionsMetricsService,
    private appServiceAzureCpuUtilizationMetricsService: AppServiceAzureCpuUtilizationMetricsService,
    private appServiceAzureMemoryUtilizationMetricsService: AppServiceAzureMemoryUtilizationMetricsService,
    private azureLoadBalancerSnatConnectionCount: AzureLoadBalancerSnatConnectionCount,
    private appServiceAwsCpuUtilizationMetricsService: AppServiceAwsCpuUtilizationMetricsService,
    private appServiceAwsMemoryUtilizationMetricsService: AppServiceAwsMemoryUtilizationMetricsService,
    private azureSqlCpuUtilizationMetricsService: AzureSqlCpuUtilizationMetricsService,
    private azureSqlReadIOPSMetricsService: AzureSqlReadIOPSMetricsService,
    private azureSqlWriteIOPSMetricsService: AzureSqlWriteIOPSMetricsService,
    private azureSqlConnectionSuccessfulMetricsService: AzureSqlConnectionSuccessfulMetricsService,
    private azureSqlMemoryUtilizationMetricsService: AzureSqlMemoryUtilizationMetricsService,
  ) {}

  private logger = new Logger(ResourceMetricsFactory.name)

  getCloudService(
    name: string,
    provider: CloudProvider,
  ): ResourceMetricsInterface {
    switch (name) {
      case ResourceTypeEnum.CPU_UTILIZATION_METRICS: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsCpuUtilization
          case CloudProvider.GCP:
            return this.gcpCpuUtilization
          case CloudProvider.AZURE:
            return this.azureCpuUtilization
          case CloudProvider.HUAWEI:
            return this.huaweiCpuUtilization
          case CloudProvider.ALC:
            return this.alcCpuUtilization
          case CloudProvider.TCC:
            return this.tccCpuUtilization
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.NETWORK_IN: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsNetworkIn
          case CloudProvider.GCP:
            return this.gcpNetworkIn
          case CloudProvider.AZURE:
            return this.azureNetworkIn
          case CloudProvider.ALC:
            return this.alcNetworkIn
          case CloudProvider.HUAWEI:
            return this.huaweiNetworkIn
          case CloudProvider.TCC:
            return this.tccNetworkIn
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.NETWORK_OUT: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsNetworkOut
          case CloudProvider.GCP:
            return this.gcpNetworkOut
          case CloudProvider.AZURE:
            return this.azureNetworkOut
          case CloudProvider.ALC:
            return this.alcNetworkOut
          case CloudProvider.HUAWEI:
            return this.huaweiNetworkOut
          case CloudProvider.TCC:
            return this.tccNetworkOut
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.MEMORY_USAGE: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsMemoryUsage
          case CloudProvider.GCP:
            return this.gcpMemoryUsage
          case CloudProvider.HUAWEI:
            return this.huaweiMemoryUsage
          case CloudProvider.TCC:
            return this.tccMemoryUsageService
          case CloudProvider.ALC:
            return this.alcMemoryUsage
          case CloudProvider.AZURE:
            return this.azureMemoryUsage
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.DISK_READ_OPS: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsDiskReadOps
          case CloudProvider.ALC:
            return this.alcDiskReadOps
          case CloudProvider.GCP:
            return this.gcpDiskReadOps
          case CloudProvider.HUAWEI:
            return this.huaweiDiskReadOps
          case CloudProvider.TCC:
            return this.tccDiskReadOps
          case CloudProvider.AZURE:
            return this.azureDiskReadOps
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.DISK_WRITE_OPS: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsDiskWriteOps
          case CloudProvider.ALC:
            return this.alcDiskWriteOps
          case CloudProvider.GCP:
            return this.gcpDiskWriteOps
          case CloudProvider.HUAWEI:
            return this.huaweiDiskWriteOps
          case CloudProvider.TCC:
            return this.tccDiskWriteOps
          case CloudProvider.AZURE:
            return this.azureDiskWriteOps
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.DISK_READ_BYTES: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsDiskReadBytes
          case CloudProvider.ALC:
            return this.alcDiskReadBytes
          case CloudProvider.GCP:
            return this.gcpDiskReadBytes
          case CloudProvider.HUAWEI:
            return this.huaweiDiskReadBytes
          case CloudProvider.TCC:
            return this.tccDiskReadBytes
          case CloudProvider.AZURE:
            return this.azureDiskReadBytes
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.DISK_WRITE_BYTES: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsDiskWriteBytes
          case CloudProvider.ALC:
            return this.alcDiskWriteBytes
          case CloudProvider.GCP:
            return this.gcpDiskWriteBytes
          case CloudProvider.HUAWEI:
            return this.huaweiDiskWriteBytes
          case CloudProvider.TCC:
            return this.tccDiskWriteBytes
          case CloudProvider.AZURE:
            return this.azureDiskWriteBytes
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DISK_USED_PERCENT: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsDiskUsedPercentMetricsService
          // GCP pending
          // case CloudProvider.GCP:
          //   return this.gcpDiskUsedPercentMetricsService
          case CloudProvider.AZURE:
            return this.azureDiskUsedPercentMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DISK_THROUGHPUT: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsDiskThroughputMetricsService
          // GCP pending
          // case CloudProvider.GCP:
          //   return this.gcpDiskThroughputMetricsService
          case CloudProvider.AZURE:
            return this.azureThroughputMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.VOLUME_READ_BYTES: {
        switch (provider) {
          case CloudProvider.ALC:
            return this.alcVolumeReadBytes
          case CloudProvider.AWS:
            return this.awsVolumeReadBytes
          case CloudProvider.HUAWEI:
            return this.huaweiVolumeReadBytes
          case CloudProvider.TCC:
            return this.tccVolumeReadBytes
          case CloudProvider.AZURE:
            return this.azureVolumeReadBytes
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.VOLUME_READ_IOPS: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsVolumeReadIOPS
          case CloudProvider.AZURE:
            return this.azureVolumeReadIOPS
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.VOLUME_READ_IOPS_PERCENT: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsVolumeReadIOPSPercent
          case CloudProvider.AZURE:
            return this.azureVolumeReadIOPSPercent
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.VOLUME_WRITE_BYTES: {
        switch (provider) {
          case CloudProvider.ALC:
            return this.alcVolumeWriteBytes
          case CloudProvider.AWS:
            return this.awsVolumeWriteBytes
          case CloudProvider.HUAWEI:
            return this.huaweiVolumeWriteBytes
          case CloudProvider.TCC:
            return this.tccVolumeWriteBytes
          case CloudProvider.AZURE:
            return this.azureVolumeWriteBytes
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.VOLUME_WRITE_IOPS: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsVolumeWriteIOPS
          case CloudProvider.AZURE:
            return this.azureVolumeWriteIOPS
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.VOLUME_WRITE_IOPS_PERCENT: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.awsVolumeWriteIOPSPercent
          case CloudProvider.AZURE:
            return this.azureVolumeWriteIOPSPercent
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN: {
        switch (provider) {
          case CloudProvider.TCC: {
            return this.tccLoadBalancerPublicTrafficInService
          }
          case CloudProvider.ALC: {
            return this.alcLoadBalancerIn
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      case ResourceTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT: {
        switch (provider) {
          case CloudProvider.TCC: {
            return this.tccLoadBalancerPublicTrafficOutService
          }
          case CloudProvider.ALC: {
            return this.alcLoadBalancerOut
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.RI_UTILIZATION_METRICS: {
        switch (provider) {
          case CloudProvider.ALC: {
            return this.alcRIUtilization
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.RI_COVERAGE_METRICS: {
        switch (provider) {
          case CloudProvider.ALC: {
            return this.alcRICoverage
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.STORAGE_NUMBER_OF_OBJECT_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsS3BucketMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.STORAGE_S3_SIZE_BYTE: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsS3SizeByteMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.STORAGE_S3_GET_REQUEST: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsS3GetRequestMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.STORAGE_S3_PUT_REQUEST: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsS3PutRequestMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DYNAMO_DB_SUCCESSFULL_REQUEST_LATENCY_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.dynamoDBSuccessfulRequestLatencyMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DYNAMO_DB_CONSUMED_READ_CAPACITY_UNITS_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.dynamoDBDynamoDBConsumedReadCapacityUnitsMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DYNAMO_DB_CONSUMED_WRITE_CAPACITY_UNITS_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.dynamoDBConsumedWriteCapacityUnitsMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DYNAMO_DB_READ_THROTTLE_EVENTS_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.dynamoDBReadThrottleEventsMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DYNAMO_DB_WRITE_THROTTLE_EVENTS_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.dynamoDBWriteThrottleEventsMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DYNAMO_DB_USAGE_READ_CAPACITY_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.dynamoDBUsageReadCapacityMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.DYNAMO_DB_USAGE_WRITE_CAPACITY_METRICS: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.dynamoDBUsageWriteCapacityMetricsService
          }
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.STORAGE_ALC_OSS_USER_STORAGE_UTILIZATION: {
        switch (provider) {
          case CloudProvider.ALC: {
            return this.alcOSSUserStorageUltilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.STORAGE_ALC_OSS_BUCKET_STORAGE_UTILIZATION: {
        switch (provider) {
          case CloudProvider.ALC: {
            return this.alcOSSBucketStorageUltilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.STORAGE_ALC_OSS_BUCKET_INTERNET_OUTBOUND: {
        switch (provider) {
          case CloudProvider.ALC: {
            return this.alcOSSBucketInternetOutboundMetricsService
          }
          default:
            return null
        }
      }

      // case ResourceTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_INBOUND: {
      //   switch (provider) {
      //     case CloudProvider.ALC: {
      //       return this.alcOSSUserInternetInboundMetricsService
      //     }
      //     default:
      //       return null
      //   }
      // }

      // case ResourceTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_OUTBOUND: {
      //   switch (provider) {
      //     case CloudProvider.ALC: {
      //       return this.alcOSSUserInternetOutboundMetricsService
      //     }
      //     default:
      //       return null
      //   }
      // }

      case ResourceTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_TX: {
        switch (provider) {
          case CloudProvider.ALC: {
            return this.alcOSSUserInternetTXMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_REQUEST_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsCloudFrontDistributionRequest
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_TOTAL_ERROR_RATE_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsCloudFrontDistributionTotalErrorRateMetricService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_UPLOADED_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsCloudFrontDistributionBytesUploadedMetricService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_DOWNLOADED_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsCloudFrontDistributionBytesDownloadedMetricService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_4XX_ERROR_RATE_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsCloudFrontDistribution4xxErrorRateMetricService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_5XX_ERROR_RATE_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsCloudFrontDistribution5xxErrorRateMetricService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.LOAD_BALANCER_APPLICATION_AWS_PROCESSED_BYTES_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsLoadBalancerApplicationProcessedByteMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.LOAD_BALANCER_APPLICATION_AWS_REQUEST_COUNT_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsLoadBalancerApplicationRequestCountMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.LOAD_BALANCER_NETWORK_AWS_PROCESSED_BYTES_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsLoadBalancerNetworkProcessedByteMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.LOAD_BALANCER_GATEWAY_AWS_PROCESSED_BYTES_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsLoadBalancerGatewayProcessedByteMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.LOAD_BALANCER_AZURE_BYTE_COUNT_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureLoadBalancerByteCountService
          }
          default:
            return null
        }
      }

       case ResourceTypeEnum.LOAD_BALANCER_SNAT_CONNECTION_COUNT_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureLoadBalancerSnatConnectionCount
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC: {
        switch (provider) {
          case CloudProvider.GCP: {
            return this.gcpLoadBalancerRequestByte
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC: {
        switch (provider) {
          case CloudProvider.GCP: {
            return this.gcpLoadBalancerResponseByte
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWSCpuUtilizationMetricsService
          }
          case CloudProvider.GCP: {
            return this.rdsGcpCpuUtilizationMetricsService
          }
          case CloudProvider.AZURE: {
            return this.rdsAzureCpuUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWDatabaseConnectionsMetricsService
          }
          case CloudProvider.GCP: {
            return this.rdsGcpDbConnectionsMetricsService
          }
          case CloudProvider.AZURE: {
            return this.rdsAzureDbConnectionsMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_FREEABLE_MEMORY_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWSFreeableMemoryMetricsService
          }
          // case CloudProvider.GCP: {
          //   return this.rdsGcpFreeableMemoryMetricsService
          // }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWSMemoryUtilizationMetricsService
          }
          case CloudProvider.GCP: {
            return this.rdsGcpMemoryUtilizationMetricsService
          }
          case CloudProvider.AZURE: {
            return this.rdsAzureMemoryUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWSNetworkReceiveMetricsService
          }
          case CloudProvider.GCP: {
            return this.rdsGcpNetworkReceiveMetricsService
          }
          case CloudProvider.AZURE: {
            return this.rdsAzureNetworkReceiveMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWSNetworkTransmitMetricsService
          }
          case CloudProvider.GCP: {
            return this.rdsGcpNetworkTransmitMetricsService
          }
          case CloudProvider.AZURE: {
            return this.rdsAzureNetworkTransmitMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_READ_IOPS_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWSReadIOPSMetricsService
          }
          case CloudProvider.GCP: {
            return this.rdsGcpReadIopsMetricsService
          }
          case CloudProvider.AZURE: {
            //  in conclusion,  the rds_read_iops table on Bigquery will store the io_consumption_percent metrics of Azure
            return this.rdsAzureReadConsumptionMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.RDS_AWS_WRITE_IOPS_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.rdsAWSWriteIOPSMetricsService
          }
          case CloudProvider.GCP: {
            return this.rdsGcpWriteIopsMetricsService
          }
          case CloudProvider.AZURE: {
            //  in conclusion,  the rds_read_iops table on Bigquery will store the io_consumption_percent metrics of Azure
            return this.rdsAzureWriteConsumptionMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.ECS_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.ecsCpuUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.ECS_MEMORY_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.ecsMemoryUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AWS_DEDICATED_HOST_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsDedicatedHostCpuUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AWS_ROUTE_53_HEALTH_CHECK_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.awsRoute53HealthCheckMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_USED_CAPACITY_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageUsedCapacityMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_BLOB_CAPACITY_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobCapacityMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_BLOB_COUNT_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobCountMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_CONTAINER_COUNT_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobContainerCountMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_INDEX_CAP_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobIndexCapMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_TRANSACTIONS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobTransactionsMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_INGRESS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobIngressMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_EGRESS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobEgressMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_STORAGE_AVAILABILITY_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureStorageBlobAvailabilityMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_TRANSACTIONS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureAccountStorageTransactionsMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_INGRESS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureAccountStorageIngressMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_EGRESS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureAccountStorageEgressMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_SERVER_LATENCY_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureAccountStorageSuccessE2eLatencyMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_E2E_LATENCY_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureAccountStorageSuccessServerLatencyMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_AVAILABILITY_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE: {
            return this.azureAccountStorageAvailabilityMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.NAT_GATEWAY_ACTIVE_CONNECTION_COUNT_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.natGatewayActiveConnectionCountMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.NAT_GATEWAY_BYTES_IN_FROM_DESTINATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.natGatewayBytesInFromDestinationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.NAT_GATEWAY_BYTES_OUT_TO_DESTINATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.natGatewayBytesOutToDestinationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.REDSHIFT_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.redshiftCpuUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.REDSHIFT_PERCENTAGE_DISK_SPACE_USED_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.redshiftPercentageDiskSpaceUsedMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.REDSHIFT_READ_THROUGHPUT_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.redshiftReadThroughputMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.REDSHIFT_WRITE_THROUGHPUT_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.redshiftWriteThroughputMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.eksNodeCpuUtilizationMetricsService
          }
          case CloudProvider.GCP: {
            return this.gkeNodeCpuUtilizationMetricsService
          }
          case CloudProvider.AZURE: {
            return this.aksNodeCpuUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.eksNodeMemoryUtilizationMetricsService
          }
          case CloudProvider.GCP: {
            return this.gkeNodeMemoryUtilizationMetricsService
          }
          case CloudProvider.AZURE: {
            return this.aksNodeMemoryUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC: {
        switch (provider) {
          case CloudProvider.GCP: {
            return this.gcpCloudStorageRequestCountMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.ELASTICACHE_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.elasticacheCpuUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.ELASTICACHE_MEMORY_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.elasticacheMemoryUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.ELASTICACHE_NETWORK_IN_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.elasticacheNetworkInMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.ELASTICACHE_NETWORK_OUT_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.elasticacheNetworkOutMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.OPENSEARCH_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.opensearchCpuUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.OPENSEARCH_MEMORY_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AWS: {
            return this.opensearchMemoryUtilizationMetricsService
          }
          default:
            return null
        }
      }

      case ResourceTypeEnum.AZURE_APP_SERVICE_CPU_UTILIZATION_METRIC:{
        switch (provider) {
          case CloudProvider.AZURE:
            return this.appServiceAzureCpuUtilizationMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.AZURE_APP_SERVICE_MEMORY_UTILIZATION_METRIC:{
        switch (provider) {
          case CloudProvider.AZURE:
            return this.appServiceAzureMemoryUtilizationMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
      
      case ResourceTypeEnum.AWS_ELASTIC_BEANSTALK_CPU_UTILIZATION: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.appServiceAwsCpuUtilizationMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }
    
      case ResourceTypeEnum.AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION: {
        switch (provider) {
          case CloudProvider.AWS:
            return this.appServiceAwsMemoryUtilizationMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.AZURE_SQL_CPU_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE:
            return this.azureSqlCpuUtilizationMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.AZURE_SQL_READ_IOPS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE:
            return this.azureSqlReadIOPSMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.AZURE_SQL_WRITE_IOPS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE:
            return this.azureSqlWriteIOPSMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }


      case ResourceTypeEnum.AZURE_SQL_DATABASE_CONNECTIONS_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE:
            return this.azureSqlConnectionSuccessfulMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      case ResourceTypeEnum.AZURE_SQL_MEMORY_UTILIZATION_METRIC: {
        switch (provider) {
          case CloudProvider.AZURE:
            return this.azureSqlMemoryUtilizationMetricsService
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      default:
        this.logger.warn(`Service ${name} not found!`)
        return null
    }
  }
}
