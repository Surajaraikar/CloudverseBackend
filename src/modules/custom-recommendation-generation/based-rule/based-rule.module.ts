import { Module } from '@nestjs/common'
import { BasedRuleService } from './based-rule.service'
import { ComputeCPUUtilizationRule } from './rules/compute-cpu-utilization.rule'
import { ComputeMemoryUtilizationRule } from './rules/compute-memory-utilization.rule'
import { ComputeNetworkTrafficRule } from './rules/compute-network-traffic.rule'
import { SnapshotAgeRule } from './rules/snapshot.rule'
import { NetworkTrafficRule } from './rules/network-traffic.rule'
import { RdsCPUUtilizationRule } from './rules/rds-cpu-utilization.rule'
import { RdsMemoryUtilizationRule } from './rules/rds-memory-utilization.rule'
import { ThresholdSettingTenantModule } from '@modules/threshold-setting-tenant/threshold-setting-tenant.module'
import { DynamoDbUsageWriteCapacityRule } from './rules/dynamo-db-usage-write-capacity.rule'
import { DynamoDbUsageReadCapacityRule } from './rules/dynamo-db-usage-read-capacity.rule'
import { NetworkRequestCountRule } from './rules/network-request-count.rule'
import { StorageVolumeReadIopsRule } from './rules/storage-volume-read-iops.rule'
import { StorageVolumeWriteIopsRule } from './rules/storage-volume-write-iops.rule'
import { S3TotalRequestRule } from './rules/s3-total-request.rule'
import { RIComputeCPUUtilizationRule } from './rules/ri-compute-cpu-utilization.rule'
import { UnderutilizedDynamoDbUsageReadCapacityRule } from './rules/underutilized/underutilized-dynamo-db-usage-read-capacity.rule'
import { UnderutilizedDynamoDbUsageWriteCapacityRule } from './rules/underutilized/underutilized-dynamo-db-usage-write-capacity.rule'
import { UnderutilizedVolumeReadIopsRule } from './rules/underutilized/underutilized-volume-read-iops.rule'
import { UnderutilizedVolumeWriteIopsRule } from './rules/underutilized/underutilized-volume-write-iops.rule'
import { UnderutilizedVMComputeNetworkTrafficRule } from './rules/underutilized/underutilized-vm-compute-network-traffic.rule'
import { UnderutilizedVMComputeMemoryUtilizationRule } from './rules/underutilized/underutilized-vm-compute-memory-utilization.rule'
import { UnderutilizedVMComputeCPUUtilizationRule } from './rules/underutilized/underutilized-vm-compute-cpu-utilization.rule'
import { UnderutilizedVolumeUsedRule } from './rules/underutilized/underutilized-volume-used.rule'
import { UnderutilizedVolumeThroughputRule } from './rules/underutilized/underutilized-volume-throughput.rule'
import { UnderutilizedVolumeIopsRule } from './rules/underutilized/underutilized-volume-iops.rule'
import { RdsIopsUtilizationRule } from './rules/rds-iops-utilization.rule'
import { RdsDatabaseConnectionsRule } from './rules/rds-database-connections.rule'
import { UnderutilizedRdsCPUUtilizationRule } from './rules/underutilized/underutilized-rds-cpu-utilization.rule'
import { UnderutilizedRdsMemoryUtilizationRule } from './rules/underutilized/underutilized-rds-memory-utilization.rule'
import { UnderutilizedRdsIopsUtilizationRule } from './rules/underutilized/underutilized-rds-iops-utilization.rule'
import { UnderutilizedEcsCpuUtilizationRule } from './rules/underutilized/underutilized-ecs-cpu-utilization.rule'
import { UnderutilizedEcsMemoryUtilizationRule } from './rules/underutilized/underutilized-ecs-memory-utilization.rule'
import { NatGatewayActiveConnectionCountRule } from './rules/nat-gateway-active-connection-count.rule'
import { UnderutilizedRedShiftCpuUtilizationRule } from './rules/underutilized/underutilized-redshift-cpu-utilization.rule'
import { UnderutilizedRedShiftPercentageDiskSpaceUsedRule } from './rules/underutilized/underutilized-redshift-percentage-disk-space-used.rule'
import { UnderutilizedRedShiftIoThroughputUtilizationRule } from './rules/underutilized/underutilized-redshift-io-throughput-utilization.rule'
import { UnderutilizedK8sNodeCpuUtilizationRule } from './rules/underutilized/underutilized-k8s-node-cpu-utilization.rule'
import { UnderutilizedK8sNodeMemoryUtilizationRule } from './rules/underutilized/underutilized-k8s-node-memory-utilization.rule'
import { UnderutilizedElasticacheCpuUtilizationRule } from './rules/underutilized/underutilized-elasticache-cpu-utilization.rule'
import { UnderutilizedElasticacheMemoryUtilizationRule } from './rules/underutilized/underutilized-elasticache-memory-utilization.rule'
import { UnderutilizedOpensearchCpuUtilizationRule } from './rules/underutilized/underutilized-opensearch-cpu-utilization.rule'
import { UnderutilizedOpensearchMemoryUtilizationRule } from './rules/underutilized/underutilized-opensearch-memory-utilization.rule'
import { RIComputeNetworkRule } from './rules/ri-compute-network.rule'
import {PurchasePlanningRDSCpuUtilizationRule} from './rules/ri-rds-cpu-utilization'
import { IdleLoadBalancerSnatConnectionCountRule } from './rules/idle-load-balancer-snat.rule'
import { IdleLoadBalancerByteCountRule } from './rules/idle-load-balancer-byte.rule'
import {PurchasePlanningK8SCPUUtilizationRule} from './rules/purchase-planning-k8s-cpu-utilization.rule'
import {IdleK8sCPUUtilizationRule} from './rules/idle-k8s-cpu-utilization.rule'
import { S3UtilizationRateRule } from './rules/underutilized/underutilized-s3-utilization-rate.rule'
import { IdleRedShiftCpuUtilizationRule } from './rules/idle-redshift-cpu-utilization.rule'
import { IdleRedShiftDiskUtilizationRule } from './rules/idle-redshift-disk-utilization.rule'
import { IdleRedShiftIoUtilizationRule } from './rules/idle-redshift-io-utilization.rule'
import { IdleSynapseAnalyticsCpuUtilizationRule } from './rules/idle-synapse-analytics-cpu-utilization.rule'
import { IdleSynapseAnalyticsDwuUtilizationRule } from './rules/idle-synapse-analytics-dwu-utilization.rule'
import { IdleElasticacheIdleDaysRule } from './rules/idle-elasticache-idle-days.rule'
import { IdleElasticacheCpuUtilizationRule } from './rules/idle-elasticache-cpu-utilization.rule'
import { IdleCloudFunctionIdleDaysRule } from './rules/idle-cloud-function-idle-days.rule'
import { UnderutilizedCloudFunctionMemoryUtilizationRule } from './rules/underutilized/underutilized-cloud-function-memory-utilization.rule'
import { IdleSnowflakeWarehouseIdleSecondsRule } from './rules/idle-sf-warehouse-idle-seconds.rule'
import { UnderutilizedSnowflakeWarehouseLoadRule } from './rules/underutilized/underutilized-sf-warehouse-load.rule'
import { IdleDatabricksClusterIdleMinutesRule } from './rules/idle-databricks-cluster.rule'
import { UnderutilizedDatabricksClusterUtilRule } from './rules/underutilized/underutilized-databricks-cluster-util.rule'

@Module({
  imports: [ThresholdSettingTenantModule],
  providers: [
    BasedRuleService,
    ComputeCPUUtilizationRule,
    ComputeMemoryUtilizationRule,
    ComputeNetworkTrafficRule,
    SnapshotAgeRule,
    NetworkTrafficRule,
    NetworkRequestCountRule,
    RdsCPUUtilizationRule,
    RdsMemoryUtilizationRule,
    RdsIopsUtilizationRule,
    RdsDatabaseConnectionsRule,
    UnderutilizedRdsCPUUtilizationRule,
    UnderutilizedRdsMemoryUtilizationRule,
    UnderutilizedRdsIopsUtilizationRule,
    DynamoDbUsageReadCapacityRule,
    DynamoDbUsageWriteCapacityRule,
    StorageVolumeReadIopsRule,
    StorageVolumeWriteIopsRule,
    S3TotalRequestRule,
    RIComputeCPUUtilizationRule,
    RIComputeNetworkRule,
    UnderutilizedDynamoDbUsageReadCapacityRule,
    UnderutilizedDynamoDbUsageWriteCapacityRule,
    UnderutilizedVolumeReadIopsRule,
    UnderutilizedVolumeWriteIopsRule,
    UnderutilizedVMComputeCPUUtilizationRule,
    UnderutilizedVMComputeMemoryUtilizationRule,
    UnderutilizedVMComputeNetworkTrafficRule,
    UnderutilizedVolumeUsedRule,
    UnderutilizedVolumeThroughputRule,
    UnderutilizedVolumeIopsRule,
    UnderutilizedEcsCpuUtilizationRule,
    UnderutilizedEcsMemoryUtilizationRule,
    NatGatewayActiveConnectionCountRule,
    UnderutilizedRedShiftCpuUtilizationRule,
    UnderutilizedRedShiftPercentageDiskSpaceUsedRule,
    UnderutilizedRedShiftIoThroughputUtilizationRule,
    UnderutilizedK8sNodeCpuUtilizationRule,
    UnderutilizedK8sNodeMemoryUtilizationRule,
    UnderutilizedElasticacheCpuUtilizationRule,
    UnderutilizedElasticacheMemoryUtilizationRule,
    UnderutilizedOpensearchCpuUtilizationRule,
    UnderutilizedOpensearchMemoryUtilizationRule,
    PurchasePlanningRDSCpuUtilizationRule,
    IdleLoadBalancerSnatConnectionCountRule,
    IdleLoadBalancerByteCountRule,
    PurchasePlanningK8SCPUUtilizationRule,
    IdleK8sCPUUtilizationRule,
    S3UtilizationRateRule,
    IdleRedShiftCpuUtilizationRule,
    IdleRedShiftDiskUtilizationRule,
    IdleRedShiftIoUtilizationRule,
    IdleSynapseAnalyticsCpuUtilizationRule,
    IdleSynapseAnalyticsDwuUtilizationRule,
    IdleElasticacheIdleDaysRule,
    IdleElasticacheCpuUtilizationRule,
    IdleCloudFunctionIdleDaysRule,
    UnderutilizedCloudFunctionMemoryUtilizationRule,
    IdleSnowflakeWarehouseIdleSecondsRule,
    UnderutilizedSnowflakeWarehouseLoadRule,
    IdleDatabricksClusterIdleMinutesRule,
    UnderutilizedDatabricksClusterUtilRule,
  ],
  exports: [BasedRuleService],
})
export class BasedRuleModule {}
