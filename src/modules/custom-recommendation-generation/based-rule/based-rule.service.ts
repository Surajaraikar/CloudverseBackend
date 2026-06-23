import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { Inject, Injectable, Logger } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { BasedRuleAbstract } from '../abstract/based-rule.abstract'
import { ComputeCPUUtilizationRule } from './rules/compute-cpu-utilization.rule'
import { ComputeMemoryUtilizationRule } from './rules/compute-memory-utilization.rule'
import { ComputeNetworkTrafficRule } from './rules/compute-network-traffic.rule'
import { SnapshotAgeRule } from './rules/snapshot.rule'
import { NetworkTrafficRule } from './rules/network-traffic.rule'
import { RdsMemoryUtilizationRule } from './rules/rds-memory-utilization.rule'
import { RdsCPUUtilizationRule } from './rules/rds-cpu-utilization.rule'
import { DynamoDbUsageWriteCapacityRule } from './rules/dynamo-db-usage-write-capacity.rule'
import { DynamoDbUsageReadCapacityRule } from './rules/dynamo-db-usage-read-capacity.rule'
import { NetworkRequestCountRule } from './rules/network-request-count.rule'
import { BasedRuleBase } from '../base/based-rule.base'
import { StorageVolumeWriteIopsRule } from './rules/storage-volume-write-iops.rule'
import { StorageVolumeReadIopsRule } from './rules/storage-volume-read-iops.rule'
import { S3TotalRequestRule } from './rules/s3-total-request.rule'
import { RIComputeCPUUtilizationRule } from './rules/ri-compute-cpu-utilization.rule'
import { UnderutilizedDynamoDbUsageReadCapacityRule } from './rules/underutilized/underutilized-dynamo-db-usage-read-capacity.rule'
import { UnderutilizedDynamoDbUsageWriteCapacityRule } from './rules/underutilized/underutilized-dynamo-db-usage-write-capacity.rule'
import { UnderutilizedVolumeReadIopsRule } from './rules/underutilized/underutilized-volume-read-iops.rule'
import { UnderutilizedVolumeWriteIopsRule } from './rules/underutilized/underutilized-volume-write-iops.rule'
import { UnderutilizedVMComputeCPUUtilizationRule } from './rules/underutilized/underutilized-vm-compute-cpu-utilization.rule'
import { UnderutilizedVMComputeMemoryUtilizationRule } from './rules/underutilized/underutilized-vm-compute-memory-utilization.rule'
import { UnderutilizedVMComputeNetworkTrafficRule } from './rules/underutilized/underutilized-vm-compute-network-traffic.rule'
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
import { PurchasePlanningK8SCPUUtilizationRule } from './rules/purchase-planning-k8s-cpu-utilization.rule'
import { IdleK8sCPUUtilizationRule } from './rules/idle-k8s-cpu-utilization.rule'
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

@Injectable()
export class BasedRuleService extends BasedRuleAbstract {
  @Inject()
  protected prisma: PrismaService
  protected logger = new Logger(BasedRuleService.name)
  constructor(
    private readonly computeCPUUtilizationRule: ComputeCPUUtilizationRule,
    private readonly computeMemoryUtilizationRule: ComputeMemoryUtilizationRule,
    private readonly computeNetworkTrafficRule: ComputeNetworkTrafficRule,
    private readonly snapshotAgeRule: SnapshotAgeRule,
    private readonly networkTrafficRule: NetworkTrafficRule,
    private readonly networkRequestCountRule: NetworkRequestCountRule,
    private readonly rdsCPUUtilizationRule: RdsCPUUtilizationRule,
    private readonly rdsMemoryUtilizationRule: RdsMemoryUtilizationRule,
    private readonly rdsIopsUtilizationRule: RdsIopsUtilizationRule,
    private readonly rdsDatabaseConnectionsRule: RdsDatabaseConnectionsRule,
    private readonly underutilizedRdsCPUUtilizationRule: UnderutilizedRdsCPUUtilizationRule,
    private readonly underutilizedRdsMemoryUtilizationRule: UnderutilizedRdsMemoryUtilizationRule,
    private readonly underutilizedRdsIopsUtilizationRule: UnderutilizedRdsIopsUtilizationRule,
    private readonly dynamoDbUsageReadCapacityRule: DynamoDbUsageReadCapacityRule,
    private readonly dynamoDbUsageWriteCapacityRule: DynamoDbUsageWriteCapacityRule,
    private readonly storageVolumeReadIopsRule: StorageVolumeReadIopsRule,
    private readonly storageVolumeWriteIopsRule: StorageVolumeWriteIopsRule,
    private readonly s3TotalRequestRule: S3TotalRequestRule,
    private readonly riComputeCPUUtilizationRule: RIComputeCPUUtilizationRule,
    private readonly underutilizedDynamoDbUsageReadCapacityRule: UnderutilizedDynamoDbUsageReadCapacityRule,
    private readonly underutilizedDynamoDbUsageWriteCapacityRule: UnderutilizedDynamoDbUsageWriteCapacityRule,
    private readonly underutilizedVolumeReadIopsRule: UnderutilizedVolumeReadIopsRule,
    private readonly underutilizedVolumeWriteIopsRule: UnderutilizedVolumeWriteIopsRule,
    private readonly underutilizedVMComputeCPUUtilizationRule: UnderutilizedVMComputeCPUUtilizationRule,
    private readonly underutilizedVMComputeMemoryUtilizationRule: UnderutilizedVMComputeMemoryUtilizationRule,
    private readonly underutilizedVMComputeNetworkTrafficRule: UnderutilizedVMComputeNetworkTrafficRule,
    private readonly underutilizedVolumeUsedRule: UnderutilizedVolumeUsedRule,
    private readonly underutilizedVolumeThroughputRule: UnderutilizedVolumeThroughputRule,
    private readonly underutilizedVolumeIopsRule: UnderutilizedVolumeIopsRule,
    private readonly underutilizedEcsCpuUtilizationRule: UnderutilizedEcsCpuUtilizationRule,
    private readonly underutilizedEcsMemoryUtilizationRule: UnderutilizedEcsMemoryUtilizationRule,
    private readonly natGatewayActiveConnectionCountRule: NatGatewayActiveConnectionCountRule,
    private readonly underutilizedRedShiftCpuUtilizationRule: UnderutilizedRedShiftCpuUtilizationRule,
    private readonly underutilizedRedShiftPercentageDiskSpaceUsedRule: UnderutilizedRedShiftPercentageDiskSpaceUsedRule,
    private readonly underutilizedRedShiftIoThroughputUtilizationRule: UnderutilizedRedShiftIoThroughputUtilizationRule,
    private readonly underutilizedK8sNodeCpuUtilizationRule: UnderutilizedK8sNodeCpuUtilizationRule,
    private readonly underutilizedK8sNodeMemoryUtilizationRule: UnderutilizedK8sNodeMemoryUtilizationRule,
    private readonly underutilizedElasticacheCpuUtilizationRule: UnderutilizedElasticacheCpuUtilizationRule,
    private readonly underutilizedElasticacheMemoryUtilizationRule: UnderutilizedElasticacheMemoryUtilizationRule,
    private readonly underutilizedOpensearchCpuUtilizationRule: UnderutilizedOpensearchCpuUtilizationRule,
    private readonly underutilizedOpensearchMemoryUtilizationRule: UnderutilizedOpensearchMemoryUtilizationRule,
    private readonly riComputeNetworkRule: RIComputeNetworkRule,
    private readonly purchasePlanningRDSCpuUtilizationRule: PurchasePlanningRDSCpuUtilizationRule,
    private readonly idleLoadBalancerSnatConnectionCountRule: IdleLoadBalancerSnatConnectionCountRule,
    private readonly idleLoadBalancerByteCountRule: IdleLoadBalancerByteCountRule,
    private readonly purchasePlanningK8SCPUUtilizationRule: PurchasePlanningK8SCPUUtilizationRule,
    private readonly idleK8sCPUUtilizationRule: IdleK8sCPUUtilizationRule,
    private readonly s3UtilizationRateRule: S3UtilizationRateRule,
    private readonly idleRedShiftCpuUtilizationRule: IdleRedShiftCpuUtilizationRule,
    private readonly idleRedShiftDiskUtilizationRule: IdleRedShiftDiskUtilizationRule,
    private readonly idleRedShiftIoUtilizationRule: IdleRedShiftIoUtilizationRule,
    private readonly idleSynapseAnalyticsCpuUtilizationRule: IdleSynapseAnalyticsCpuUtilizationRule,
    private readonly idleSynapseAnalyticsDwuUtilizationRule: IdleSynapseAnalyticsDwuUtilizationRule,
    private readonly idleElasticacheIdleDaysRule: IdleElasticacheIdleDaysRule,
    private readonly idleElasticacheCpuUtilizationRule: IdleElasticacheCpuUtilizationRule,
    private readonly idleCloudFunctionIdleDaysRule: IdleCloudFunctionIdleDaysRule,
    private readonly underutilizedCloudFunctionMemoryUtilizationRule: UnderutilizedCloudFunctionMemoryUtilizationRule,
    private readonly idleSnowflakeWarehouseIdleSecondsRule: IdleSnowflakeWarehouseIdleSecondsRule,
    private readonly underutilizedSnowflakeWarehouseLoadRule: UnderutilizedSnowflakeWarehouseLoadRule,
    private readonly idleDatabricksClusterIdleMinutesRule: IdleDatabricksClusterIdleMinutesRule,
    private readonly underutilizedDatabricksClusterUtilRule: UnderutilizedDatabricksClusterUtilRule,
  ) {
    super()
  }

  getService(
    resourceData: ResourceData,
    rule: ThresholdSettingTenantEntity,
  ): BasedRuleBase | undefined {
    const type = rule?.thresholdResource?.type
    switch (type) {
      case ThresholdResourceEnum.COMPUTE_CPU_UTILIZATION:
        return this.computeCPUUtilizationRule

      case ThresholdResourceEnum.COMPUTE_MEMORY_UTILIZATION:
        return this.computeMemoryUtilizationRule

      case ThresholdResourceEnum.COMPUTE_NETWORK:
        return this.computeNetworkTrafficRule

      case ThresholdResourceEnum.SNAPSHOT_AGE:
        return this.snapshotAgeRule

      case ThresholdResourceEnum.NETWORK_TRAFFIC:
        return this.networkTrafficRule

      case ThresholdResourceEnum.NETWORK_REQUEST_COUNT:
        return this.networkRequestCountRule

      case ThresholdResourceEnum.RDS_CPU_UTILIZATION:
        return this.rdsCPUUtilizationRule

      case ThresholdResourceEnum.RDS_MEMORY_UTILIZATION:
        return this.rdsMemoryUtilizationRule

      case ThresholdResourceEnum.RDS_IOPS_UTILIZATION:
        return this.rdsIopsUtilizationRule

      case ThresholdResourceEnum.RDS_DATABASE_CONNECTIONS:
        return this.rdsDatabaseConnectionsRule

      case ThresholdResourceEnum.UNDERUTILIZED_RDS_CPU_UTILIZATION:
        return this.underutilizedRdsCPUUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_RDS_MEMORY_UTILIZATION:
        return this.underutilizedRdsMemoryUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_RDS_IOPS_UTILIZATION:
        return this.underutilizedRdsIopsUtilizationRule

      case ThresholdResourceEnum.DYNAMO_DB_USAGE_READ_CAPACITY:
        return this.dynamoDbUsageReadCapacityRule

      case ThresholdResourceEnum.DYNAMO_DB_USAGE_WRITE_CAPACITY:
        return this.dynamoDbUsageWriteCapacityRule

      case ThresholdResourceEnum.STORAGE_READ_IOPS:
        return this.storageVolumeReadIopsRule

      case ThresholdResourceEnum.STORAGE_WRITE_IOPS:
        return this.storageVolumeWriteIopsRule

      case ThresholdResourceEnum.S3_TOTAL_REQUEST:
        return this.s3TotalRequestRule

      case ThresholdResourceEnum.RI_COMPUTE_CPU_UTILIZATION:
        return this.riComputeCPUUtilizationRule

      case ThresholdResourceEnum.RI_COMPUTE_NETWORK:
        return this.riComputeNetworkRule

      case ThresholdResourceEnum.UNDERUTILIZED_DYNAMO_DB_USAGE_READ_CAPACITY:
        return this.underutilizedDynamoDbUsageReadCapacityRule

      case ThresholdResourceEnum.UNDERUTILIZED_DYNAMO_DB_USAGE_WRITE_CAPACITY:
        return this.underutilizedDynamoDbUsageWriteCapacityRule

      case ThresholdResourceEnum.UNDERUTILIZED_VOLUME_READ_IOPS:
        return this.underutilizedVolumeReadIopsRule

      case ThresholdResourceEnum.UNDERUTILIZED_VOLUME_WRITE_IOPS:
        return this.underutilizedVolumeWriteIopsRule

      case ThresholdResourceEnum.UNDERUTILIZED_VOLUME_IOPS_PERCENT:
        return this.underutilizedVolumeIopsRule

      case ThresholdResourceEnum.UNDERUTILIZED_VOLUME_USED_PERCENT:
        return this.underutilizedVolumeUsedRule

      case ThresholdResourceEnum.UNDERUTILIZED_VOLUME_THROUGHPUT_PERCENT:
        return this.underutilizedVolumeThroughputRule

      case ThresholdResourceEnum.UNDERUTILIZED_VM_COMPUTE_CPU_UTILIZATION:
        return this.underutilizedVMComputeCPUUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_VM_COMPUTE_MEMORY_UTILIZATION:
        return this.underutilizedVMComputeMemoryUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_VM_COMPUTE_NETWORK:
        return this.underutilizedVMComputeNetworkTrafficRule

      case ThresholdResourceEnum.UNDERUTILIZED_ECS_CPU_UTILIZATION:
        return this.underutilizedEcsCpuUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_ECS_MEMORY_UTILIZATION:
        return this.underutilizedEcsMemoryUtilizationRule

      case ThresholdResourceEnum.NAT_GATEWAY_ACTIVE_CONNECTION_COUNT:
        return this.natGatewayActiveConnectionCountRule

      case ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_CPU_UTILIZATION:
        return this.underutilizedRedShiftCpuUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_PERCENTAGE_DISK_SPACE_USED:
        return this.underutilizedRedShiftPercentageDiskSpaceUsedRule

      case ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_IO_THROUGHPUT_UTILIZATION:
        return this.underutilizedRedShiftIoThroughputUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_CPU_UTILIZATION:
        return this.underutilizedK8sNodeCpuUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_MEMORY_UTILIZATION:
        return this.underutilizedK8sNodeMemoryUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_CPU_UTILIZATION:
        return this.underutilizedElasticacheCpuUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_MEMORY_UTILIZATION:
        return this.underutilizedElasticacheMemoryUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_OPENSEARCH_CPU_UTILIZATION:
        return this.underutilizedOpensearchCpuUtilizationRule

      case ThresholdResourceEnum.UNDERUTILIZED_OPENSEARCH_MEMORY_UTILIZATION:
        return this.underutilizedOpensearchMemoryUtilizationRule

      case ThresholdResourceEnum.PURCHASE_PLANNING_RDS_CPU_UTILIZATION:
        return this.purchasePlanningRDSCpuUtilizationRule

      case ThresholdResourceEnum.IDLE_LOAD_BALANCER_SNAT:
        return this.idleLoadBalancerSnatConnectionCountRule
      
      case ThresholdResourceEnum.IDLE_LOAD_BALANCER_BYTE:
          return this.idleLoadBalancerByteCountRule

      case ThresholdResourceEnum.PURCHASE_PLANNING_K8S_CPU_UTILIZATION:
        return this.purchasePlanningK8SCPUUtilizationRule
      
      case ThresholdResourceEnum.IDLE_K8S_CPU_UTILIZATION:
        return this.idleK8sCPUUtilizationRule
        
      case ThresholdResourceEnum.S3_UTILIZATION_RATE:
        return this.s3UtilizationRateRule

      case ThresholdResourceEnum.IDLE_REDSHIFT_CPU_UTILIZATION:
        return this.idleRedShiftCpuUtilizationRule
            
      case ThresholdResourceEnum.IDLE_REDSHIFT_DISK_UTILIZATION:
        return this.idleRedShiftDiskUtilizationRule
            
      case ThresholdResourceEnum.IDLE_REDSHIFT_IO_UTILIZATION:
        return this.idleRedShiftIoUtilizationRule

      case ThresholdResourceEnum.IDLE_SYNAPSE_ANALYTICS_CPU_UTILIZATION:
        return this.idleSynapseAnalyticsCpuUtilizationRule
            
      case ThresholdResourceEnum.IDLE_SYNAPSE_ANALYTICS_DWU_UTILIZATION:
        return this.idleSynapseAnalyticsDwuUtilizationRule
        
      case ThresholdResourceEnum.IDLE_ELASTICACHE_IDLE_DAYS:
        return this.idleElasticacheIdleDaysRule

      case ThresholdResourceEnum.IDLE_ELASTICACHE_CPU_UTILIZATION:
        return this.idleElasticacheCpuUtilizationRule
        
      case ThresholdResourceEnum.IDLE_CLOUD_FUNCTION_IDLE_DAYS:
        return this.idleCloudFunctionIdleDaysRule
        
      case ThresholdResourceEnum.UNDERUTILIZED_CLOUD_FUNCTION_MEMORY_UTILIZATION:
        return this.underutilizedCloudFunctionMemoryUtilizationRule
        
      case ThresholdResourceEnum.IDLE_SF_WAREHOUSE_IDLE_SECONDS:
        return this.idleSnowflakeWarehouseIdleSecondsRule
        
      case ThresholdResourceEnum.UNDERUTILIZED_SF_WAREHOUSE_LOAD:
        return this.underutilizedSnowflakeWarehouseLoadRule
      
      case ThresholdResourceEnum.IDLE_DATABRICKS_CLUSTER_IDLE_MINUTES:
        return this.idleDatabricksClusterIdleMinutesRule
      
      case ThresholdResourceEnum.UNDERUTILIZED_DATABRICKS_CLUSTER_UTIL:
        return this.underutilizedDatabricksClusterUtilRule

        default:
        this.logger.warn(`Rule ${type} do not find service`)
        return undefined
    }
  }
}
