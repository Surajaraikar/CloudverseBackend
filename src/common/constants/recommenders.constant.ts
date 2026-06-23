export enum GcpRecommenderIds {
  IDLE_VM = 'google.compute.instance.IdleResourceRecommender',
  IDLE_PERSISTENT_DISK = 'google.compute.disk.IdleResourceRecommender',
  IDLE_IP_ADDRESS = 'google.compute.address.IdleResourceRecommender',
  IDLE_IMAGE = 'google.compute.image.IdleResourceRecommender',
  MACHINE_TYPE = 'google.compute.instance.MachineTypeRecommender',
}

export enum GCPRecommenderIdleCEResourcesInsights {
  DISK_IDLE_RESOURCE = 'google.compute.instance.IdleResourceInsight',
  IMAGE_IDLE_RESOURCE = 'google.compute.image.IdleResourceInsight',
  ADDRESS_IDLE_RESOURCE = 'google.compute.address.IdleResourceInsight',
}

export enum GCPRecommenderVMInsights {
  CPU_USAGE = 'google.compute.instance.CpuUsageInsight',
  CPU_USAGE_PREDICTION = 'google.compute.instance.CpuUsagePredictionInsight',
  CPU_USAGE_TREND = 'google.compute.instance.CpuUsageTrendInsight',
  MEMORY_USAGE = 'google.compute.instance.MemoryUsageInsight',
  MEMORY_USAGE_PREDICTION = 'google.compute.instance.MemoryUsagePredictionInsight',
  NETWORK_THROUGHPUT = 'google.compute.instance.NetworkThroughputInsight',
}

export enum AzureRecommendationCategory {
  COST = 'Cost',
  PERFORMANCE = 'Performance',
  SECURITY = 'Security',
  HIGH_AVAILABILITY = 'HighAvailability',
  OPERATIONAL_EXCELLENCE = 'OperationalExcellence',
}

export enum AzureRecommendationTypeGuid {
  IDLE_VM = 'e10b1381-5f0a-47ff-8c7b-37bd13d7c974',
  IDLE_DISK = '48eda464-1485-4dcf-a674-d0905df5054a',
  PURCHASE_PLANNING = '89515250-1243-43d1-b4e7-f9437cedffd8',
}

export const GCPRecommenderInsights = {
  GCPRecommenderIdleCEResourcesInsights,
  GCPRecommenderVMInsights,
}

export type GCPRecommenderInsights =
  | GCPRecommenderIdleCEResourcesInsights
  | GCPRecommenderVMInsights

export enum RECOMMENDATION_ACTION_ENUM {
  STOP = 'Stop',
  DELETE = 'Delete',
  SNAPSHOT_DELETE = 'Snapshot and delete',
  RDS_DELETE = 'Terminate the RDS instance',
  UNDERUTILIZED_RDS = 'Downsize the underutilized RDS instance to save on cost',
  DYNAMO_DB_DELETE = 'Delete the Dynamo DB table',
  VOLUME_DELETE = 'Take a snapshot and delete the volume',
  S3_DELETE = 'Migrate to a lower cost storage option and delete the S3 bucket',
  BOLB_STORAGE_DELETE = 'Migrate to a lower cost storage option and delete the blob storage',
  GCS_DELETE = 'Migrate to a lower cost storage option and delete the GCS bucket',
  PURCHASE_PLANNING_RI = `Consider the below options for purchasing a reservation<br/>
  1. Consider purchasing a Standard RI with All Upfront payment option for a 1 or 3 year term  (or)<br/>
  2. Consider purchasing a Standard RI with Partial Upfront payment option for a 1 or 3 year term  (or)<br/>
  3. Consider purchasing a Standard RI with No Upfront payment option for a 1 or 3 year term
  `,
  PURCHASE_PLANNING_K8S = `Consider the below options for purchasing a reservation<br/>
  1. Consider purchasing a Standard RI with All Upfront payment option for a 1 or 3 year term  (or)<br/>
  2. Consider purchasing a Standard RI with Partial Upfront payment option for a 1 or 3 year term  (or)<br/>
  3. Consider purchasing a Standard RI with No Upfront payment option for a 1 or 3 year term
  `,
  UNDERUTILIZED_DYNAMO_DB = 'Consider changing the capacity mode from provisioned to on-demand or lowering the provisioned read/ write capacity units of this dynamo DB table',
  UNDERUTILIZED_VOLUME = 'Downsize the underutilized storage volume to save on cost',
  UNDERUTILIZED_VM = 'Downsize the underutilized VM to save on cost',
  UNDERUTILIZED_ECS = 'Consider an ECS Task Definition with lower provisioned CPU and Memory to save on cost',
  NAT_GATEWAY = 'Decommission idle NAT gateway',
  UNDERUTILIZED_NAT_GATEWAY = 'Switch to NAT Instance for cost efficiency',
  PURCHASE_PLANNING_NAT_GATEWAY = 'Add NAT Gateways to availability zones for high availability.',
  UNDERUTILIZED_REDSHIFT = 'Downsize the underutilized Redshift cluster nodes to save on cost',
  UNDERUTILIZED_K8S_NODE = 'Downsize the underutilized K8s Node to save on cost',
  UNDERUTILIZED_ELASTICACHE = 'Downsize the underutilized Elasticache cluster nodes to save on cost',
  UNDERUTILIZED_OPENSEARCH = 'Downsize the underutilized Opensearch cluster nodes to save on cost',
  AHB_RECOMMENDATION = 'Enable Azure Hybrid Benefit to reduce licensing costs',
  IDLE_APP_SERVICE = 'Consider deleting the App Service',
  IDLE_ELASTIC_BEANSTALK = 'Consider deleting the Elastic Beanstalk environment',
  S3_RIGHTSIZE = 'Optimize S3 storage tier for cost efficiency',
  BLOB_STORAGE_RIGHTSIZE = 'Optimize blob storage tier for cost efficiency', 
  GCS_RIGHTSIZE = 'Optimize GCS storage class for cost efficiency',
  REDSHIFT_PAUSE_RESUME = 'Pause/resume this cluster during idle times to reduce costs',
  SYNAPSE_PAUSE_RESUME = 'Pause/resume this dedicated SQL pool during idle times to reduce costs',
  UNDERUTILIZED_SYNAPSE_ANALYTICS = 'Downsize the underutilized Synapse Analytics DWU to save on cost',
  ELASTICACHE_DELETE = 'Delete the idle ElastiCache cluster',
  AZURE_CACHE_DELETE = 'Delete idle Azure Cache for Redis',
  UNDERUTILIZED_AZURE_CACHE = 'Downsize Azure Cache tier',
  MEMORYSTORE_DELETE = 'delete_memorystore',
  UNDERUTILIZED_MEMORYSTORE = 'downsize_memorystore',
  UNDERUTILIZED_CLOUD_FUNCTION = 'Right-size provisioned memory for Cloud Function',
  SWITCH_TO_SPOT = 'Switch to Spot VM to save on cost',
  CLOUD_FUNCTION_DELETE = 'Delete the idle Cloud Function',
  IDLE_SNOWFLAKE_WAREHOUSE = 'Consider suspending the Snowflake Warehouse when not in use to save costs',
  UNDERUTILIZED_SNOWFLAKE_WAREHOUSE = 'Consider downsizing the Snowflake Warehouse to a smaller size to save costs',
  IDLE_DATABRICKS_CLUSTER = 'Shut down or delete the idle Databricks cluster',
  UNDERUTILIZED_DATABRICKS_CLUSTER = 'Downsize the underutilized Databricks cluster to save on cost',
}
