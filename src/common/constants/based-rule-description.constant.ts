import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { RECOMMENDATION_ACTION_ENUM } from './recommenders.constant'

export const BASED_RULE_DESCRIPTION = {
  [ThresholdCategoryEnum.PURCHASE_PLANNING_RI]:
    'In the last {{period}} days, the average CPU utilization is greater than {{value}}%.',
  [ThresholdCategoryEnum.PURCHASE_PLANNING_K8S]:
    'In the last {{period}} days, the average CPU utilization is greater than {{value}}%.',
  [ThresholdCategoryEnum.IDLE_LOAD_BALANCER]:
    'In the last {{period}} days, the average CPU utilization is greater than {{value}}%.',
  [ThresholdResourceEnum.IDLE_LOAD_BALANCER_BYTE]:
    'The average Bytes transmitted through the load balancer was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_LOAD_BALANCER_SNAT]:
    'The average Snat Connection Count for the Load Balancer was less than {{value}}{{unit}}.',
  [ThresholdCategoryEnum.PURCHASE_PLANNING_RDS]:
    'In the last {{period}} days, the average CPU utilization is greater than {{value}}%.',
  [ThresholdResourceEnum.COMPUTE_CPU_UTILIZATION]:
    'In the last {{period}} days, the average CPU utilization for the Idle VM was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.PURCHASE_PLANNING_RDS_CPU_UTILIZATION]:
    'The average CPU utilization for the Instance was more than {{value}}{{unit}}.',
  [ThresholdResourceEnum.PURCHASE_PLANNING_K8S_CPU_UTILIZATION]:
    'The average CPU utilization for the Instance was more than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_K8S_CPU_UTILIZATION]:
    'The average CPU utilization for the Idle Node was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.COMPUTE_MEMORY_UTILIZATION]:
    'In the last {{period}} days, the average Memory utilization for the Idle VM was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.COMPUTE_NETWORK]:
    'In the last {{period}} days, the average Network traffic for the Idle VM was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.SNAPSHOT_AGE]:
    'A snapshot is unused for more than {{value}} days.',
  [`${ThresholdCategoryEnum.COMPUTE}_${RECOMMENDATION_ACTION_ENUM.DELETE}`]: `VM is stopped. Terminate the VM.`,
  [`${ThresholdCategoryEnum.IDLE_K8S}_${RECOMMENDATION_ACTION_ENUM.DELETE}`]: `Node is stopped. Terminate the VM.`,
  [ThresholdResourceEnum.NETWORK_TRAFFIC]:
    'In the last {{period}} days, the average Network traffic for the Idle Load Balancer was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.NETWORK_REQUEST_COUNT]:
    'In the last {{period}} days, the average request count for the Idle Load Balancer was less than {{value}}.',
  [ThresholdResourceEnum.RDS_CPU_UTILIZATION]:
    'The average CPU utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.RDS_MEMORY_UTILIZATION]:
    'The average memory usage has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.RDS_IOPS_UTILIZATION]:
    'The average IOPS has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.RDS_DATABASE_CONNECTIONS]:
    'The average database connections have been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.DYNAMO_DB_USAGE_READ_CAPACITY]:
    'The consumed read units on this DB table are less than or equal to {{value}}{{unit}} of the provisioned read capacity units for a period of {{period}} days.',
  [ThresholdResourceEnum.DYNAMO_DB_USAGE_WRITE_CAPACITY]:
    'The consumed write units on this DB table are less than or equal to {{value}}{{unit}} of the provisioned write capacity units for a period of {{period}} days.',
  [ThresholdResourceEnum.ELASTIC_IP]:
    'An allocated Elastic IP address (EIP) is not associated with a running VM instance.',
  [ThresholdResourceEnum.STORAGE_READ_IOPS]:
    'In the last {{period}} days, the average Read IOPS of the Idle Volume is less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.STORAGE_WRITE_IOPS]:
    'In the last {{period}} days, the average Write IOPS of the Idle Volume is less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.S3_TOTAL_REQUEST]:
    'The number of accesses made to this bucket is less than {{value}} per day for the last {{period}} days.',
  [`${ThresholdResourceEnum.S3_TOTAL_REQUEST}_AZURE`]:
    'The number of accesses made to this blob storage is less than {{value}} per day for the last {{period}} days.',
  [ThresholdResourceEnum.RI_COMPUTE_CPU_UTILIZATION]:
    'The average CPU utilization is greater than {{value}}% for a period of {{period}} days.',
  [ThresholdResourceEnum.RI_COMPUTE_MEMORY_UTILIZATION]:
    'The average memory utilization is greater than {{value}}% for a period of {{period}} days.',
  [ThresholdResourceEnum.RI_COMPUTE_NETWORK]:
    'The average network utilization is greater than {{value}} byte for a period of {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_DYNAMO_DB_USAGE_READ_CAPACITY]:
    'The consumed read units on this dynamo DB table are less than or equal to {{value}}{{unit}} of the provisioned read capacity units for a period of {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_DYNAMO_DB_USAGE_WRITE_CAPACITY]:
    'The consumed write units on this dynamo DB table are less than or equal to {{value}}{{unit}} of the provisioned write capacity units for a period of {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_VOLUME_READ_IOPS]:
    'In the last {{period}} days, the average Read IOPS of the Idle Volume is less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_VOLUME_WRITE_IOPS]:
    'In the last {{period}} days, the average Write IOPS of the Idle Volume is less than {{value}}{{unit}}.',

  [ThresholdResourceEnum.UNDERUTILIZED_VOLUME_USED_PERCENT]:
    'In the last {{period}} days, the average Storage Utilization is less than {{value}}{{unit}} of provisioned capacity.',
  [ThresholdResourceEnum.UNDERUTILIZED_VOLUME_IOPS_PERCENT]:
    'In the last {{period}} days, the average IOPS is less than {{value}}{{unit}} of provisioned capacity.',
  [ThresholdResourceEnum.UNDERUTILIZED_VOLUME_THROUGHPUT_PERCENT]:
    'In the last {{period}} days, the average Throughput Utilization is less than {{value}}{{unit}} of provisioned capacity.',

  [ThresholdResourceEnum.UNDERUTILIZED_VM_COMPUTE_CPU_UTILIZATION]:
    'In the last {{period}} days, the average CPU utilization for the underutilized VM was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_VM_COMPUTE_MEMORY_UTILIZATION]:
    'In the last {{period}} days, the average Memory utilization for the underutilized VM was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_VM_COMPUTE_NETWORK]:
    'In the last {{period}} days, the average Network traffic for the underutilized VM was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_CPU_UTILIZATION]:
    'The average CPU utilization has been less than the threshold limit',
  [ThresholdResourceEnum.UNDERUTILIZED_RDS_CPU_UTILIZATION]:
    'The average CPU utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_RDS_MEMORY_UTILIZATION]:
    'The average memory usage has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_RDS_IOPS_UTILIZATION]:
    'The average IOPS has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_CPU_UTILIZATION]:
    'The average CPU utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_MEMORY_UTILIZATION]:
    'The average memory utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_OPENSEARCH_CPU_UTILIZATION]:
    'The average CPU utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_OPENSEARCH_MEMORY_UTILIZATION]:
    'The average memory utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.S3_UTILIZATION_RATE]: 
    'In the last {{period}} days, this storage resource had less than {{value}} requests per day on average.',
  [ThresholdResourceEnum.NAT_GATEWAY_ACTIVE_CONNECTION_COUNT]:
    'In the last {{period}} days, the average active connections for this NAT Gateway was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.NAT_GATEWAY_NETWORK_TRAFFIC]:
    'In the last {{period}} days, the average network traffic for this NAT Gateway was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_CPU_UTILIZATION]:
    'In the last {{period}} days, the average CPU utilization for the underutilized Redshift cluster was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_PERCENTAGE_DISK_SPACE_USED]:
    'In the last {{period}} days, the average disk space utilization for the underutilized Redshift cluster was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_IO_THROUGHPUT_UTILIZATION]:
    'In the last {{period}} days, the average I/O throughput utilization for the underutilized Redshift cluster was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_REDSHIFT_CPU_UTILIZATION]:
    'In the last {{period}} days, the average CPU utilization for the idle Redshift cluster was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_REDSHIFT_DISK_UTILIZATION]:
    'In the last {{period}} days, the average disk space utilization for the idle Redshift cluster was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_REDSHIFT_IO_UTILIZATION]:
    'In the last {{period}} days, the average I/O throughput utilization for the idle Redshift cluster was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_SYNAPSE_ANALYTICS_CPU_UTILIZATION]:
  'In the last {{period}} days, the average CPU utilization for the idle Synapse Analytics SQL pool was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_SYNAPSE_ANALYTICS_DWU_UTILIZATION]:
  'In the last {{period}} days, the average DWU utilization for the idle Synapse Analytics SQL pool was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_SYNAPSE_IDLE_DAYS]:
  'The Synapse Analytics SQL pool has been idle for {{value}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS_CPU_UTILIZATION]:
  'In the last {{period}} days, the average CPU utilization for the underutilized Synapse Analytics SQL pool was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS_DWU_UTILIZATION]:
  'In the last {{period}} days, the average DWU utilization for the underutilized Synapse Analytics SQL pool was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_ELASTICACHE_IDLE_DAYS]:
    'The ElastiCache cluster has been idle for {{value}} days.',
  [ThresholdResourceEnum.IDLE_ELASTICACHE_CPU_UTILIZATION]:
    'In the last {{period}} days, the average CPU utilization for the idle ElastiCache cluster was less than {{value}}{{unit}}.',
  [ThresholdResourceEnum.IDLE_AZURE_CACHE_IDLE_DAYS]:
    'The Azure Cache for Redis instance has been idle for {{value}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_AZURE_CACHE_CPU_UTILIZATION]:
    'The average CPU utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_AZURE_CACHE_CONNECTED_CLIENTS]:
    'The average number of connected clients has been less than {{value}} over the last {{period}} days.',
  [ThresholdResourceEnum.IDLE_MEMORYSTORE_IDLE_DAYS]:
    'The Memorystore instance has been idle for {{value}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_MEMORYSTORE_CPU_UTILIZATION]:
    'The average CPU utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_MEMORYSTORE_MEMORY_UTILIZATION]:
    'The average memory utilization has been less than {{value}}{{unit}} over the last {{period}} days.',
  [ThresholdResourceEnum.UNDERUTILIZED_CLOUD_FUNCTION_MEMORY_UTILIZATION]:
    'The average memory utilization has been less than {{value}}{{unit}} over the last {{period}} days. The function can be downsized to a smaller memory tier to save cost.',
  [ThresholdResourceEnum.UNDERUTILIZED_SF_WAREHOUSE_LOAD]:
    'In the last {{period}} days, the average Snowflake warehouse load has been less than {{value}} {{unit}}. The warehouse can be resized to a smaller size to save cost.',
  [ThresholdResourceEnum.IDLE_SF_WAREHOUSE_IDLE_SECONDS]:
    'In the last {{period}} days, this Snowflake warehouse has been idle for more than {{value}} {{unit}} per day on average. Configure auto-suspend or suspend the warehouse to avoid idle costs.',
  [ThresholdResourceEnum.IDLE_DATABRICKS_CLUSTER_IDLE_MINUTES]:
    'In the last {{period}} days, this Databricks cluster has been idle for more than {{value}} {{unit}} per day on average. Shut down or delete the cluster to avoid idle costs.',
  [ThresholdResourceEnum.UNDERUTILIZED_DATABRICKS_CLUSTER_UTIL]:
    'In the last {{period}} days, the average Databricks cluster utilization has been less than {{value}} {{unit}}. The cluster can be downsized to a smaller size to save cost.',
}

export const BASED_RULE_TITLE = {
  [ThresholdCategoryEnum.COMPUTE]: {
    RUNNING: `Save {{cost}} by {{action}} the VM '{{cloudId}}'`,
    STOPPED: `VM is stopped. Terminate the VM '{{cloudId}}'`,
  },
    [ThresholdCategoryEnum.IDLE_K8S]: {
    RUNNING: `Save {{cost}} by {{action}} the resource '{{cloudId}}'`,
    STOPPED: `Resource is stopped. Terminate the Resource '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.IDLE_LOAD_BALANCER]: {
    RUNNING: `Save {{cost}} by {{action}} the Load Balancer '{{cloudId}}'`,
    STOPPED: `Load Balancer is stopped. Terminate the Load Balancer '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.STORAGE]: {
    RUNNING: `Save {{cost}} by {{action}} Idle Volume '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.NETWORK]: {
    RUNNING: `Save {{cost}} by {{action}} Idle Load Balancer '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.SNAPSHOT]: {
    RUNNING: `Save {{cost}} by {{action}} the Snapshot '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.DYNAMO_DB]: {
    RUNNING: `Save {{cost}} by {{action}} the DB table '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_DYNAMO_DB]: {
    RUNNING: `Save {{cost}} by lowering the provisioned read/ write capacity units of the Dynamo DB table '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.ELASTIC_IP]: {
    RUNNING: `Save {{cost}} by {{action}} unassociated IP address '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.S3]: {
    RUNNING: `Save {{cost}} by moving your data to a lower storage option and deleting S3 bucket '{{cloudId}}'`,
  },
  [`${ThresholdCategoryEnum.S3}_AZURE`]: {
    RUNNING: `Save {{cost}} cost by moving your data to a lower storage option and deleting this blob storage '{{cloudId}}'`,
  },
  [`${ThresholdCategoryEnum.S3}_GCP`]: {
    RUNNING: `Save {{cost}} cost by moving your data to a lower storage option and deleting this GCS bucket '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.PURCHASE_PLANNING_RI]: {
    RUNNING: `Save {{cost}} cost by purchasing a reservation for '{{cloudId}}' instance`,
  },
  [ThresholdCategoryEnum.PURCHASE_PLANNING_K8S]: {
    RUNNING: `Save {{cost}} cost by purchasing a reservation for '{{cloudId}}' instance`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_VOLUME]: {
    RUNNING: `Save {{cost}} by reducing the size of the volume '{{cloudId}}' to half its capacity`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_VM]: {
    RUNNING: `Save {{cost}} by downsizing to {{familyType}} VM '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_RDS]: {
    RUNNING: `Save {{cost}} by downsizing to {{familyType}} RDS instance '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_ECS]: {
    RUNNING: `Save {{cost}} by downsizing to Task Definition with provisioned {{cpu}} vCPU and {{memory}} GB Memory for ECS service '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.NAT_GATEWAY]: {
    RUNNING: `Save {{cost}} running costs by decommissioning or consolidating idle NAT gateway '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_NAT_GATEWAY]: {
    RUNNING: `Save {{cost}} by switching to NAT Instance type '{{instanceType}}' for the underutilized NAT gateway '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_REDSHIFT]: {
    RUNNING: `Save {{cost}} by downsizing to instance type '{{familyType}}' for the underutilized Redshift cluster '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_K8S_NODE]: {
    RUNNING: `Save {{cost}} by downsizing to instance type '{{familyType}}' for the underutilized K8s node '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_ELASTICACHE]: {
    RUNNING: `Save {{cost}} by downsizing to instance type '{{familyType}}' for the underutilized Elasticache cluster '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_OPENSEARCH]: {
    RUNNING: `Save {{cost}} by downsizing to instance type '{{familyType}}' for the underutilized Opensearch cluster '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.PURCHASE_PLANNING_RDS]: {
    RUNNING: `Save {{cost}} cost by purchasing a reservation for '{{cloudId}}' instance`,
  },
  [`${ThresholdCategoryEnum.UNDERUTILIZED_S3}_UNDERUTILIZED`]: {
    RUNNING: `Save {{cost}} by optimizing storage class for underutilized S3 bucket '{{cloudId}}'`,
  },
  [`${ThresholdCategoryEnum.UNDERUTILIZED_S3}_UNDERUTILIZED_AZURE`]: {
    RUNNING: `Save {{cost}} by optimizing access tier for underutilized Blob Storage '{{cloudId}}'`,
  },
  [`${ThresholdCategoryEnum.UNDERUTILIZED_S3}_UNDERUTILIZED_GCP`]: {
    RUNNING: `Save {{cost}} by optimizing storage class for underutilized Cloud Storage bucket '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_REDSHIFT]: {
    RUNNING: `Save {{cost}} by downsizing to instance type '{{familyType}}' for the underutilized Redshift cluster '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.IDLE_REDSHIFT]: {
    RUNNING: `Save {{cost}} by pausing the idle Redshift cluster '{{cloudId}}' during idle times`,
    STOPPED: `Redshift cluster is stopped. Consider terminating the cluster '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.IDLE_SYNAPSE_ANALYTICS]: {
    RUNNING: `Save {{cost}} by pausing the idle Synapse Analytics SQL pool '{{cloudId}}' during idle times`,
    STOPPED: `Synapse Analytics SQL pool is paused. Consider resuming only when needed '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS]: {
    RUNNING: `Save {{cost}} by downsizing to instance type '{{familyType}}' for the underutilized Synapse Analytics SQL pool '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.IDLE_ELASTICACHE]: {
    RUNNING: `Save {{cost}} by deleting the idle ElastiCache cluster '{{cloudId}}'`,
    STOPPED: `ElastiCache cluster is stopped. Consider terminating the cluster '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.IDLE_AZURE_CACHE]: {
    RUNNING: `Save {{cost}} by deleting the idle Azure Cache for Redis '{{cloudId}}'`,
    STOPPED: `Azure Cache is stopped. Consider terminating the cache '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_AZURE_CACHE]: {
    RUNNING: `Save {{cost}} by downsizing to {{familyType}} tier for Azure Cache '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.IDLE_MEMORYSTORE]: {
    RUNNING: `Save {{cost}} by deleting the idle Memorystore instance '{{cloudId}}'`,
    STOPPED: `Memorystore instance is stopped. Consider terminating the instance '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_MEMORYSTORE]: {
    RUNNING: `Save {{cost}} by downsizing to instance type '{{familyType}}' for the underutilized Memorystore instance '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_CLOUD_FUNCTION]: {
    RUNNING: `Save {{cost}} by decreasing provisioned memory from {{fromMemory}} MB to {{toMemory}} MB for cloud function '{{cloudId}}'`,
  },  
  [ThresholdCategoryEnum.IDLE_CLOUD_FUNCTION]: {
    RUNNING: `Save {{cost}} by deleting the idle Cloud Function '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_SNOWFLAKE_WAREHOUSE]: {
    RUNNING: `Save {{cost}} by resizing Snowflake warehouse '{{cloudId}}' from {{fromSize}} to {{toSize}}`,
  },
  [ThresholdCategoryEnum.IDLE_SNOWFLAKE_WAREHOUSE]: {
    RUNNING: `Save {{cost}} by suspending idle Snowflake warehouse '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.IDLE_DATABRICKS_CLUSTER]: {
    RUNNING: `Save {{cost}} by shutting down or deleting idle Databricks cluster '{{cloudId}}'`,
  },
  [ThresholdCategoryEnum.UNDERUTILIZED_DATABRICKS_CLUSTER]: {
    RUNNING: "Save {{cost}} by downsizing Databricks cluster '{{cloudId}}' from {{familyType}}"
  },
}
