import { TagMappingEnum } from '../enums/tag-mapping.enum'
import { CostTypesEnum } from '../enums/cost-types.enum'
import { DataMappingEnum } from '../enums/data-mapping.enum'
import { ResourceTypeEnum } from '../enums/resource-types.enum'
import { ResourceCategoryTypesEnum } from '../enums/resource-category-types.enum'
import { CloudProvider } from '../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PerformanceMetricsTypeEnum } from '../../@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

export const RESOURCE_CATEGORY_IDS = {
  CDN: 1,
  COMPUTE: 2,
  CLOUD_MONITOR: 3,
  COST: 4,
  DATA_MAPPING: 5,
  DEVOPS: 6,
  NETWORKING: 7,
  OTHERS: 8,
  PLATFORM: 9,
  STORAGE: 10,
  TAG_MAPPING: 11,
  PRODUCT: 12,
  RECOMMENDATION: 13,
  RECOMMENDER_INSIGHT: 14,
  METRICS: 15,
  DATABASE: 16,
  PUBSUB: 17,
  CONTAINER: 18,
  CUSTOM_RECOMMENDATION: 19,
  CUSTOM_RECOMMENDATION_GENERATION: 20,
  THRESHOLD_OBSERVATION: 21,
  TRAFFIC: 22,
}

/*
 * Resource Category
 * Label: The value used in the UI
 */
export const DataSeed = {
  resourceCategories: [
    //1
    {
      id: RESOURCE_CATEGORY_IDS.CDN,
      name: 'CDN',
      label: 'CDN',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //2
    {
      id: RESOURCE_CATEGORY_IDS.COMPUTE,
      name: 'COMPUTE',
      label: 'Compute',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //3
    {
      id: RESOURCE_CATEGORY_IDS.CLOUD_MONITOR,
      name: 'CLOUD_MONITOR',
      label: 'Cloud Monitor',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //4
    {
      id: RESOURCE_CATEGORY_IDS.COST,
      name: 'COST',
      type: ResourceCategoryTypesEnum.CLOUD_COST,
    },
    //5
    {
      id: RESOURCE_CATEGORY_IDS.DATA_MAPPING,
      name: 'DATA_MAPPING',
      type: ResourceCategoryTypesEnum.SYSTEM,
    },
    //6
    {
      id: RESOURCE_CATEGORY_IDS.DEVOPS,
      name: 'DEVOPS',
      label: 'DevOps',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //7
    {
      id: RESOURCE_CATEGORY_IDS.NETWORKING,
      name: 'NETWORKING',
      label: 'Networking',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //8
    {
      id: RESOURCE_CATEGORY_IDS.OTHERS,
      name: 'OTHERS',
      label: 'Others',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //9
    {
      id: RESOURCE_CATEGORY_IDS.PLATFORM,
      name: 'PLATFORM',
      label: 'Platform',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //10
    {
      id: RESOURCE_CATEGORY_IDS.STORAGE,
      name: 'STORAGE',
      label: 'Storage',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //11
    {
      id: RESOURCE_CATEGORY_IDS.TAG_MAPPING,
      name: 'TAG_MAPPING',
      type: ResourceCategoryTypesEnum.SYSTEM,
    },
    //12
    {
      id: RESOURCE_CATEGORY_IDS.PRODUCT,
      name: 'PRODUCT',
      label: 'Product',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //13
    {
      id: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
      name: 'RECOMMENDATION',
      label: 'Recommendation',
      type: ResourceCategoryTypesEnum.RECOMMENDATION,
    },
    //14
    {
      id: RESOURCE_CATEGORY_IDS.RECOMMENDER_INSIGHT,
      name: 'RECOMMENDER_INSIGHT',
      label: 'RecommenderInsight',
      type: ResourceCategoryTypesEnum.RECOMMENDATION,
    },
    //14
    {
      id: RESOURCE_CATEGORY_IDS.METRICS,
      name: 'METRICS',
      label: 'Metrics',
      type: ResourceCategoryTypesEnum.METRICS,
    },
    //15
    {
      id: RESOURCE_CATEGORY_IDS.DATABASE,
      name: 'DATABASE',
      label: 'Database',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //17
    {
      id: RESOURCE_CATEGORY_IDS.PUBSUB,
      name: 'PUBSUB',
      label: 'PubSub',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    //18
    {
      id: RESOURCE_CATEGORY_IDS.CONTAINER,
      name: 'CONTAINER',
      label: 'Container',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
    // 19
    {
      id: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION,
      name: 'CUSTOM_RECOMMENDATION',
      label: 'Custom Recommendation',
      type: ResourceCategoryTypesEnum.CUSTOM_RECOMMENDATION,
    },
    // 20
    {
      id: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
      name: 'CUSTOM_RECOMMENDATION_GENERATION',
      label: 'Custom Recommendation Generation',
      type: ResourceCategoryTypesEnum.CUSTOM_RECOMMENDATION,
    },
    // 21
    {
      id: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
      name: 'THRESHOLD_OBSERVATION',
      label: 'Threshold Observation',
      type: ResourceCategoryTypesEnum.CUSTOM_RECOMMENDATION,
    },
    // 22
    {
      id: RESOURCE_CATEGORY_IDS.TRAFFIC,
      name: 'TRAFFIC',
      label: 'Traffic ',
      type: ResourceCategoryTypesEnum.CLOUD_RESOURCE,
    },
  ],
  resourceTypes: [
    {
      name: ResourceTypeEnum.CE_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    {
      name: ResourceTypeEnum.CE_ELASTIC_IP,
      label: 'Elastic IP',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_VOLUME,
      label: 'Volume',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    {
      name: ResourceTypeEnum.CE_NETWORK,
      label: 'VPC',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_NAT_GATEWAY,
      label: 'NAT Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_SNAPSHOT,
      label: 'Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.CE_FIREWALL,
      label: 'Firewall',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_RESERVED_INSTANCE,
      label: 'Reserved Instance',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    {
      name: ResourceTypeEnum.CE_NETWORK_INTERFACE,
      label: 'Network Interface',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_SPOT_INSTANCE,
      label: 'Spot Instance',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    {
      name: ResourceTypeEnum.CE_APPLICATION,
      label: 'Application',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    {
      name: ResourceTypeEnum.CE_SECURITY_GROUP,
      label: 'Security Group',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_SUBNET,
      label: 'Subnet',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_IMAGE,
      label: 'Image',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.CE_BACKEND,
      label: 'Backend',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    {
      name: ResourceTypeEnum.STORAGE_OBJECT,
      label: 'Object Storage',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.OBJECT_BUCKET,
      label: 'Object Bucket',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.STORAGE_FILE,
      label: 'File Storage',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.STORAGE_DATA_SHARE,
      label: 'Data Share',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.STORAGE_BLOB,
      label: 'Blob Storage',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      label: 'Blob Storage Service',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.STORAGE_TABLE,
      label: 'Table Storage',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.STORAGE_GLACIER_VAULT,
      label: 'Glacier Vault',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.CE_HOST,
      label: 'Host',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    {
      name: ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP,
      label: 'LB Target Group',
      categoryId: RESOURCE_CATEGORY_IDS.COMPUTE,
    },
    // {
    //   name: ResourceTypeEnum.NETWORK_FIREWALL,
    //   label: 'Network Firewall',
    //   categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    // },
    {
      name: ResourceTypeEnum.NETWORK_WEB_APPLICATION_FIREWALL,
      label: 'Web Application Firewall',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.NETWORK_DNS_PRIVATE,
      label: 'Private DNS',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.NETWORK_DNS_PUBLIC,
      label: 'Public DNS',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.NETWORK_HOSTED_ZONE,
      label: 'Hosted Zone',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.NETWORK_HEALTH_CHECK,
      label: 'Health Check',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.NETWORK_DOMAIN,
      label: 'Domain',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.NETWORK_RESOLVER_RULE,
      label: 'Resolver Rule',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.NETWORK_RESOLVER_ENDPOINT,
      label: 'Resolver Enpoint',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_LOAD_BALANCER,
      label: 'Load Balancer',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION,
      label: 'Load Balancer Application',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK,
      label: 'Load Balancer Network',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CE_LOAD_BALANCER_ELASTIC_IP,
      label: 'Load Balancer Elastic IP',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.MQ_BROKER,
      label: 'MQ Broker',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.MQ_CONFIGURATION,
      label: 'MQ Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DATABASE_PLATFORM,
      label: 'Database Plaform',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DATABASE_CLUSTER,
      label: 'Database Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_RDS,
      label: 'RDS',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_RDS_SUBNET_GROUP,
      label: 'RDS DB Subnet Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_RDS_SECURITY_GROUP,
      label: 'RDS DB Security Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_RDS_SNAPSHOT,
      label: 'RDS DB Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_RDS_EVENT_SUBSCRIPTION,
      label: 'RDS Event Subscription',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_RDS_CLUSTER_SNAPSHOT,
      label: 'RDS DB Cluster Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE,
      label: 'RDS DB Reserved Instance',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_RDS_OPTION_GROUP,
      label: 'RDS DB Option Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DB_DDS,
      label: 'Document Database Service ',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_RDS_INSTANCE,
      label: 'RDS DB Instance',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_RDS_CLUSTER_PARAM_GROUP,
      label: 'RDS Cluster Parameter Group',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_RDS_PARAM_GROUP,
      label: 'RDS Parameter Group',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_DYNAMODB_TABLE,
      label: 'DynamoDB Table',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_MONGO,
      label: 'Mongo',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_CASSANDRA,
      label: 'Cassandra',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_REDIS,
      label: 'Redis',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_INFLUX,
      label: 'Influx',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_GAUSSDB,
      label: 'GaussDB',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_COSMOSDB,
      label: 'CosmosDB',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_MARIADB,
      label: 'Database for MariaDB',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_UGO_EVALUATION_PROJECT,
      label: 'UGO Evaluation Project',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_UGO_MIGRATION_PROJECT,
      label: 'UGO Migration Project',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_SQL,
      label: 'Database for SQL',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_SQL_MANAGED_INSTANCE,
      label: 'SQL Managed Instance',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_SQL_VIRTUAL_MACHINE,
      label: 'SQL Virtual Machine',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_MYSQL,
      label: 'Database for MySQL',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_POSTGRESQL,
      label: 'Database for PostgreSQL',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_SQL_DATABASE,
      label: 'SQL Database',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_SQL_USER,
      label: 'SQL User',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.PUB_SUB,
      label: 'Pubsub',
      categoryId: RESOURCE_CATEGORY_IDS.PUBSUB,
    },
    {
      name: CostTypesEnum.COST_COMMON,
      label: 'Cost Common',
      categoryId: RESOURCE_CATEGORY_IDS.COST,
    },
    {
      name: CostTypesEnum.COST_DAILY,
      label: 'Cost Daily',
      categoryId: RESOURCE_CATEGORY_IDS.COST,
    },
    {
      name: CostTypesEnum.COST_WEEKLY,
      label: 'Cost Weekly',
      categoryId: RESOURCE_CATEGORY_IDS.COST,
    },
    {
      name: CostTypesEnum.COST_MONTHLY,
      label: 'Cost Monthly',
      categoryId: RESOURCE_CATEGORY_IDS.COST,
    },
    {
      name: CostTypesEnum.COST_QUARTERLY,
      label: 'Cost Quarterly',
      categoryId: RESOURCE_CATEGORY_IDS.COST,
    },
    {
      name: CostTypesEnum.COST_BILLING,
      label: 'Cost Billing',
      categoryId: RESOURCE_CATEGORY_IDS.COST,
    },
    {
      name: DataMappingEnum.TAGGING,
      label: 'Tag',
      categoryId: RESOURCE_CATEGORY_IDS.DATA_MAPPING,
    },
    {
      name: TagMappingEnum.TAG_POLICY,
      categoryId: RESOURCE_CATEGORY_IDS.TAG_MAPPING,
    },
    {
      name: ResourceTypeEnum.IDLE_VM_RECOMMENDER,
      label: 'Idle VM',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
    },
    {
      name: ResourceTypeEnum.IDLE_PD_RECOMMENDER,
      label: 'Idle PD',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
    },
    {
      name: ResourceTypeEnum.IDLE_IP_ADDRESS_RECOMMENDER,
      label: 'Idle IP Address',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
    },
    {
      name: ResourceTypeEnum.IDLE_IMAGE_RECOMMENDER,
      label: 'Idle Image',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
    },
    {
      name: ResourceTypeEnum.RIGHTSIZING_RECOMMENDER,
      label: 'Right Sizing',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
    },
    {
      name: ResourceTypeEnum.PURCHASE_PLANNING_RECOMMENDER,
      label: 'Purchase Planning',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
    },
    {
      name: ResourceTypeEnum.ADVISOR_CHECK_RECOMMENDER,
      label: 'Advisor Check',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
    },
    {
      name: ResourceTypeEnum.AHB_RECOMMENDATION,
      label: 'Azure Hybrid Benefit',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.CPU_USAGE_RECOMMENDER_INSIGHT,
      label: 'CPU Usage Recommender Insight',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDER_INSIGHT,
    },
    {
      name: ResourceTypeEnum.NETWORK_USAGE_RECOMMENDER_INSIGHT,
      label: 'Network Usage Recommender Insight',
      categoryId: RESOURCE_CATEGORY_IDS.RECOMMENDER_INSIGHT,
    },
    {
      name: ResourceTypeEnum.CE_GLOBAL_ADDRESS,
      label: 'Global Address',
      categoryId: RESOURCE_CATEGORY_IDS.NETWORKING,
    },
    {
      name: ResourceTypeEnum.CPU_UTILIZATION_METRICS,
      label: 'CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.NETWORK_IN,
      label: 'Network Input',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.NETWORK_OUT,
      label: 'Network Output',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.MEMORY_USAGE,
      label: 'Memory Usage',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DISK_READ_OPS,
      label: 'Disk Read Ops',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DISK_WRITE_OPS,
      label: 'Disk Write Ops',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DISK_READ_BYTES,
      label: 'Disk Read Bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DISK_WRITE_BYTES,
      label: 'Disk Write Bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.VOLUME_READ_BYTES,
      label: 'Volume Read Bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.VOLUME_WRITE_BYTES,
      label: 'Volume Write Bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.VOLUME_READ_IOPS,
      label: 'Volume Read IOPS',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.VOLUME_WRITE_IOPS,
      label: 'Volume Write IOPS',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.VOLUME_READ_IOPS_PERCENT,
      label: 'Volume Read IOPS Percent',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.VOLUME_WRITE_IOPS_PERCENT,
      label: 'Volume Write IOPS Percent',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN,
      label: 'Load Balancer Traffic In',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT,
      label: 'Load Balancer Traffic Out',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.BIGQUERY_DATASET,
      label: 'BigQuery Dataset',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.BIGQUERY_TABLE,
      label: 'BigQuery Table',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.RI_UTILIZATION_METRICS,
      label: 'RI Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.STORAGE_ALC_OSS_USER_STORAGE_UTILIZATION,
      label: 'OSS User Storage Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_TX,
      label: 'OSS User Internet Outbound Traffic',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    // {
    //   name: ResourceTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_INBOUND,
    //   label: 'OSS User Internet Outbound',
    //   categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    // },
    // {
    //   name: ResourceTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_OUTBOUND,
    //   label: 'OSS User Internet Inbound',
    //   categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    // },
    {
      name: ResourceTypeEnum.STORAGE_ALC_OSS_BUCKET_STORAGE_UTILIZATION,
      label: 'OSS Bucket Storage Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_APPLICATION_AWS_PROCESSED_BYTES_METRIC,
      label: 'LB Application AWS Processed Bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_APPLICATION_AWS_REQUEST_COUNT_METRIC,
      label: 'LB Application AWS Request Count',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_NETWORK_AWS_PROCESSED_BYTES_METRIC,
      label: 'LB Network AWS Processed Bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_GATEWAY_AWS_PROCESSED_BYTES_METRIC,
      label: 'LB Gateway AWS Processed Bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_AZURE_BYTE_COUNT_METRIC,
      label: 'LB Azure Byte Count',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_SNAT_CONNECTION_COUNT_METRIC,
      label: 'LB Azure Snat Connection Count',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC,
      label: 'LB GCP Request Byte Count',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC,
      label: 'LB GCP Response Byte Count',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC,
      label: 'RDS AWS Cpu Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC,
      label: 'RDS AWS Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_FREEABLE_MEMORY_METRIC,
      label: 'RDS AWS Freeable Memory',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_CONTAINER,
      label: 'AWS Lightsail Container',
      categoryId: RESOURCE_CATEGORY_IDS.CONTAINER,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC,
      label: 'RDS AWS Network Receive',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC,
      label: 'RDS AWS Network Transmit',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_READ_IOPS_METRIC,
      label: 'RDS AWS Read IOPS',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_WRITE_IOPS_METRIC,
      label: 'RDS AWS Write IOPS',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC,
      label: 'RDS AWS DB Connections',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.ECS_CPU_UTILIZATION_METRIC,
      label: 'ECS CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.ECS_MEMORY_UTILIZATION_METRIC,
      label: 'ECS Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AWS_DEDICATED_HOST_CPU_UTILIZATION_METRIC,
      label: 'AWS Dedicated Host CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AWS_ROUTE_53_HEALTH_CHECK_METRIC,
      label: 'AWS Route 53 Health Check',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.STORAGE_ALC_OSS_BUCKET_INTERNET_OUTBOUND,
      label: 'OSS Bucket Internet Outbound',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.RI_COVERAGE_METRICS,
      label: 'RI Coverage',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DB_ELASTICACHE,
      label: 'Elastic Cache',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.DB_ELASTICACHE_SNAPSHOT,
      label: 'Elastic Cache Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.ELASTIC_BEANSTALK,
      label: 'Elastic Beanstalk Application',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.ELASTIC_BEANSTALK_VERSION,
      label: 'Elastic Beanstalk Version',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.ELASTIC_BEANSTALK_ENV,
      label: 'Elastic Beanstalk Environment',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.ELASTIC_BEANSTALK_CONFIG_TEMPLATE,
      label: 'Elastic Beanstalk Config Template',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.DATABASE_CONNECTION_POOL,
      label: 'Database Connection Pools',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.STORAGE_NUMBER_OF_OBJECT_METRICS,
      label: 'Number of object metrics',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.STORAGE_S3_SIZE_BYTE,
      label: 'Storage S3 Bucket size in bytes',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.STORAGE_S3_GET_REQUEST,
      label: 'Storage S3 Get Request',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.STORAGE_S3_PUT_REQUEST,
      label: 'Storage S3 Put Request',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DYNAMO_DB_SUCCESSFULL_REQUEST_LATENCY_METRICS,
      label: 'DynamoDB Successful Request Latency',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DYNAMO_DB_CONSUMED_READ_CAPACITY_UNITS_METRICS,
      label: 'Dynamo DB Consumed Read Capacity Units Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DYNAMO_DB_CONSUMED_WRITE_CAPACITY_UNITS_METRICS,
      label: 'Dynamo DB Consumed Write Capacity Units Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DYNAMO_DB_READ_THROTTLE_EVENTS_METRICS,
      label: 'Dynamo DB Read Throttle Events Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DYNAMO_DB_WRITE_THROTTLE_EVENTS_METRICS,
      label: 'Dynamo DB Write Throttle Events Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DYNAMO_DB_USAGE_READ_CAPACITY_METRICS,
      label: 'Dynamo DB Usage Read Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DYNAMO_DB_USAGE_WRITE_CAPACITY_METRICS,
      label: 'Dynamo DB Usage Write Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.NAT_GATEWAY_ACTIVE_CONNECTION_COUNT_METRIC,
      label: 'NAT Gateway Active Connection Count',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.NAT_GATEWAY_BYTES_IN_FROM_DESTINATION_METRIC,
      label: 'NAT Gateway Bytes In From Destination',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.NAT_GATEWAY_BYTES_OUT_TO_DESTINATION_METRIC,
      label: 'NAT Gateway Bytes Out To Destination',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.REDSHIFT_CPU_UTILIZATION_METRIC,
      label: 'RedShift CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.REDSHIFT_PERCENTAGE_DISK_SPACE_USED_METRIC,
      label: 'RedShift Percentage Disk Space Used',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.REDSHIFT_READ_THROUGHPUT_METRIC,
      label: 'RedShift Read Throughput',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.REDSHIFT_WRITE_THROUGHPUT_METRIC,
      label: 'RedShift Write Throughput',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC,
      label: 'K8s Node CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC,
      label: 'K8s Node Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC,
      label: 'GCP Cloud Storage Request Count',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.ELASTICACHE_CPU_UTILIZATION_METRIC,
      label: 'Elasticache CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.ELASTICACHE_MEMORY_UTILIZATION_METRIC,
      label: 'Elasticache Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.ELASTICACHE_NETWORK_IN_METRIC,
      label: 'Elasticache Network In',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.ELASTICACHE_NETWORK_OUT_METRIC,
      label: 'Elasticache Network Out',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.OPENSEARCH_CPU_UTILIZATION_METRIC,
      label: 'OpenSearch CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.OPENSEARCH_MEMORY_UTILIZATION_METRIC,
      label: 'OpenSearch Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_APP_SERVICE_CPU_UTILIZATION_METRIC,
      label: 'Azure App Service CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_APP_SERVICE_MEMORY_UTILIZATION_METRIC,
      label: 'Azure App Service Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_SQL_CPU_UTILIZATION_METRIC,
      label: 'Azure SQL CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_SQL_READ_IOPS_METRIC,
      label: 'Azure SQL Read IOPS',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_SQL_WRITE_IOPS_METRIC,
      label: 'Azure SQL Write IOPS',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_SQL_NETWORK_RECEIVE_METRIC,
      label: 'Azure SQL Network Receive',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_SQL_NETWORK_TRANSMIT_METRIC,
      label: 'Azure SQL Network Transmit',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_SQL_DATABASE_CONNECTIONS_METRIC,
      label: 'Azure SQL Database Connections',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_SQL_MEMORY_UTILIZATION_METRIC,
      label: 'Azure SQL Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.CONTAINER_REGISTRY,
      label: 'Container Registry',
      categoryId: RESOURCE_CATEGORY_IDS.CONTAINER,
    },
    {
      name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
      label: 'Kubernetes Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.CONTAINER,
    },
    {
      name: ResourceTypeEnum.CONTAINER_K8S_NODE,
      label: 'Kubernetes Node',
      categoryId: RESOURCE_CATEGORY_IDS.CONTAINER,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_COMPUTE_CPU_UTILIZATION,
      label: 'Threshold Observation Compute CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_COMPUTE_MEMORY_UTILIZATION,
      label: 'Threshold Observation Compute Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_COMPUTE_NETWORK_TRAFFIC,
      label: 'Threshold Observation Compute Network Traffic',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_NETWORK_TRAFFIC,
      label: 'Threshold Observation Network Traffic',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_CPU_UTILIZATION,
      label: 'Threshold Observation RDS CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_MEMORY_UTILIZATION,
      label: 'Threshold Observation RDS Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_DATABASE_CONNECTIONS,
      label: 'Threshold Observation RDS Database Connections',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_RDS_IOPS_UTILIZATION,
      label: 'Threshold Observation RDS IOPS Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_ECS_CPU_UTILIZATION,
      label: 'Threshold Observation ECS CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_ECS_MEMORY_UTILIZATION,
      label: 'Threshold Observation ECS Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_NAT_GATEWAY_ACTIVE_CONNECTION_COUNT,
      label: 'Threshold Observation Nat Gateway Active Connection Count',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_NAT_GATEWAY_NETWORK_TRAFFIC,
      label: 'Threshold Observation Nat Gateway Network Traffic',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_REDSHIFT_CPU_UTILIZATION,
      label: 'Threshold Observation RedShift CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_REDSHIFT_PERCENTAGE_DISK_SPACE_USED,
      label: 'Threshold Observation RedShift Percentage Disk Space Used',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_REDSHIFT_IO_THROUGHPUT_UTILIZATION,
      label: 'Threshold Observation RedShift IO Throughput Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_K8S_NODE_CPU_UTILIZATION,
      label: 'Threshold Observation K8s Node CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_K8S_NODE_MEMORY_UTILIZATION,
      label: 'Threshold Observation K8s Node Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_NETWORK_REQUEST_COUNT,
      label: 'Threshold Observation Network Request Count',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_DYNAMO_DB_USAGE_READ_CAPACITY,
      label: 'Threshold Observation DynamoDB Usage Read Capacity',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_DYNAMO_DB_USAGE_WRITE_CAPACITY,
      label: 'Threshold Observation DynamoDB Usage Write Capacity',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_READ_IOPS_PERCENT,
      label: 'Threshold Observation Volume Read IOPS Percent',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_WRITE_IOPS_PERCENT,
      label: 'Threshold Observation Volume Write IOPS Percent',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_IOPS_PERCENT,
      label: 'Threshold Observation Volume IOPS Percent',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_USED_PERCENT,
      label: 'Threshold Observation Volume Used Percent',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_VOLUME_THROUGHPUT_PERCENT,
      label: 'Threshold Observation Volume Throughput Percent',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_S3_TOTAL_REQUEST,
      label: 'Threshold Observation S3 Total Request',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_ELASTICACHE_CPU_UTILIZATION,
      label: 'Threshold Observation Elasticache CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_ELASTICACHE_MEMORY_UTILIZATION,
      label: 'Threshold Observation Elasticache Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_ELASTICACHE_NETWORK_TRAFFIC,
      label: 'Threshold Observation Elasticache Network Traffic',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_OPENSEARCH_CPU_UTILIZATION,
      label: 'Threshold Observation OpenSearch CPU Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.THRESHOLD_OBSERVATION_OPENSEARCH_MEMORY_UTILIZATION,
      label: 'Threshold Observation OpenSearch Memory Utilization',
      categoryId: RESOURCE_CATEGORY_IDS.THRESHOLD_OBSERVATION,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_IDLE,
      label: 'Idle Resource',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_UNDERUTILISED,
      label: 'Underutilized Resource',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_PURCHASE_PLANNING,
      label: 'Purchase Planning',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_SKU_ANALYSIS,
      label: 'Sku Analysis',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_BIG_QUERY,
      label: 'Big Query',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_AZURE_APP_SERVICE,
      label: 'Azure App Service',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_SPOT,
      label: 'Spot',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    },
    {
      name: ResourceTypeEnum.MEDIAPACKAGE_CHANNEL,
      label: 'Mediapackage Channel',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.MEDIAPACKAGE_ORIGIN_ENDPOINT,
      label: 'Mediapackage Origin Endpoint',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.MEDIAPACKAGE_ASSET,
      label: 'Mediapackage Asset',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.MEDIAPACKAGE_PACKAGING_CONFIGURATION,
      label: 'Mediapackage Packaging Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
      label: 'AWS Cloudfront Distribution',
      categoryId: RESOURCE_CATEGORY_IDS.CDN,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_STREAMING_DISTRIBUTION,
      label: 'AWS Cloudfront Streaming Distribution',
      categoryId: RESOURCE_CATEGORY_IDS.CDN,
    },
    {
      name: ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_CHANNEL,
      label: 'AWS Elemental MediaLive Channel',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT,
      label: 'AWS Elemental MediaLive Input',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP,
      label: 'AWS Elemental MediaLive Input Security Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIACONNECT_FLOW,
      label: 'AWS Elemental MediaConnect Flow',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIASTORE_CONTAINER,
      label: 'AWS Elemental MediaStore Container',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIATAILOR_PLAYBACK_CONFIGURATION,
      label: 'AWS Elemental MediaTailor Playback Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIAPACKAGE_PACKAGING_GROUP,
      label: 'AWS Elemental MediaPackage Packaging Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_KMS_ALIAS,
      label: 'AWS KMS Alias',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_KMS_KEY,
      label: 'AWS KMS Key',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ECS_CLUSTER,
      label: 'ECS Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ECS_SERVICE,
      label: 'ECS Service',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ECS_TASK,
      label: 'ECS Task',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ECS_TASK_DEFINITION,
      label: 'ECS Task Definition',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ECS_CONTAINER_INSTANCE,
      label: 'ECS Container Instance',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_REQUEST_METRIC,
      label: 'AWS CloudFront Distribution Request Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_TOTAL_ERROR_RATE_METRIC,
      label: 'AWS CloudFront Distribution Total Error Rate Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_4XX_ERROR_RATE_METRIC,
      label: 'AWS CloudFront Distribution 4xx Error Rate Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_5XX_ERROR_RATE_METRIC,
      label: 'AWS CloudFront Distribution 5xx Error Rate Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_UPLOADED_METRIC,
      label: 'AWS CloudFront Distribution Bytes Uploaded Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_DOWNLOADED_METRIC,
      label: 'AWS CloudFront Distribution Bytes Downloaded Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AWS_CLOUDFORMATION_STACK,
      label: 'AWS CloudFormation Stack',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_CLOUDFORMATION_STACK_SET,
      label: 'AWS CloudFormation StackSet',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_USED_CAPACITY_METRIC,
      label: 'Azure storage Used Capacity Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_TRANSACTIONS_METRIC,
      label: 'Azure Account Storage Transactions Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_INGRESS_METRIC,
      label: 'Azure Account Storage Ingress Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_EGRESS_METRIC,
      label: 'Azure Account Storage Egress Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_SERVER_LATENCY_METRIC,
      label: 'Azure Account Storage Success Server Latency Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_E2E_LATENCY_METRIC,
      label: 'Azure Account Storage Success E2E Latency Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_ACCOUNT_STORAGE_AVAILABILITY_METRIC,
      label: 'Azure Account Storage Availability Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_BLOB_CAPACITY_METRIC,
      label: 'Azure storage Blob Capacity Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_BLOB_COUNT_METRIC,
      label: 'Azure storage Blob Count Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_BLOB_PROVISIONED_SIZE_METRIC,
      label: 'Azure storage Blob Provisioned Size Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_CONTAINER_COUNT_METRIC,
      label: 'Azure storage Container Count Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_INDEX_CAP_METRIC,
      label: 'Azure storage Index Cap Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_TRANSACTIONS_METRIC,
      label: 'Azure storage Transactions Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_INGRESS_METRIC,
      label: 'Azure storage Ingress Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_EGRESS_METRIC,
      label: 'Azure storage Egress Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_SUCCESS_SERVER_LATENCY_METRIC,
      label: 'Azure storage Success Server Latency Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_SUCCESS_E2E_LATENCY_METRIC,
      label: 'Azure storage Success E2E Latency Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_AVAILABILITY_METRIC,
      label: 'Azure storage Availability Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.AZURE_STORAGE_AVAILABILITY_METRIC,
      label: 'Azure storage Availability Metric',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.EGRESS,
      label: 'Egress',
      categoryId: RESOURCE_CATEGORY_IDS.TRAFFIC,
    },
    {
      name: ResourceTypeEnum.AWS_API_GATEWAY_ACCOUNT,
      label: 'AWS API Gateway Account',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_API_GATEWAY_API_KEY,
      label: 'AWS API Gateway API Key',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_API_GATEWAY_DOMAIN_NAME,
      label: 'AWS API Gateway Domain Name',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_API_GATEWAY_REST_API,
      label: 'AWS API Gateway Rest API',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_API_GATEWAY_STAGE,
      label: 'AWS API Gateway Stage',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_API_GATEWAY_USAGE_PLAN,
      label: 'AWS API Gateway Usage Plan',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SNS_TOPIC,
      label: 'AWS SNS Topic',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SNS_SUBSCRIPTION,
      label: 'AWS SNS Subscription',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SQS_QUEUE,
      label: 'AWS SQS Queue',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_LAMBDA_FUNCTION,
      label: 'AWS Lambda Function',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_LAMBDA_LAYER,
      label: 'AWS Lambda Layer',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_LAMBDA_LAYER_VERSION,
      label: 'AWS Lambda Layer Version',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_LAMBDA_ALIAS,
      label: 'AWS Lambda Alias',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_LAMBDA_EVENT_SOURCE_MAPPING,
      label: 'AWS Lambda Event Source Mapping',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_CLOUDWATCH_ALARM,
      label: 'AWS Cloudwatch Alarm',
      categoryId: RESOURCE_CATEGORY_IDS.CLOUD_MONITOR,
    },
    {
      name: ResourceTypeEnum.AWS_CLOUDWATCH_DASHBOARD,
      label: 'AWS Cloudwatch Dashboard',
      categoryId: RESOURCE_CATEGORY_IDS.CLOUD_MONITOR,
    },
    {
      name: ResourceTypeEnum.AWS_CLOUDWATCH_LOG_GROUP,
      label: 'AWS Cloudwatch Log Group',
      categoryId: RESOURCE_CATEGORY_IDS.CLOUD_MONITOR,
    },
    {
      name: ResourceTypeEnum.AWS_CLOUDWATCH_EVENT_RULE,
      label: 'AWS Cloudwatch Event Rule',
      categoryId: RESOURCE_CATEGORY_IDS.CLOUD_MONITOR,
    },
    {
      name: ResourceTypeEnum.AWS_CLOUDTRAIL,
      label: 'AWS Cloudtrail',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_AMPLIFY_APP,
      label: 'AWS Amplify App',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_AMPLIFY_DOMAIN,
      label: 'AWS Amplify Domain',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_AMPLIFY_BRANCH,
      label: 'AWS Amplify Branch',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_WORKSPACES_WORKSPACE,
      label: 'AWS Workspaces Workspace',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_CONFIG,
      label: 'AWS Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_COGNITO_IDENTITY_POOL,
      label: 'AWS Cognito Identity Pool',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_COGNITO_USER_POOL,
      label: 'AWS Cognito User Pool',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_FSX_FILE_SYSTEM,
      label: 'AWS FSX File System',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DRS_SOURCE_SERVER,
      label: 'AWS DRS Source Server',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SES_IDENTITY,
      label: 'AWS SES Identity',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SES_CONFIGURATION_SET,
      label: 'AWS SES Configuration Set',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SES_DEDICATED_IP_POOL,
      label: 'AWS SES Dedicated IP Pool',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SES_CONTACT_LIST,
      label: 'AWS SES Contact List',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DOCUMENT_DB_INSTANCE,
      label: 'AWS Document Db Instance',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DOCUMENT_DB_CLUSTER,
      label: 'AWS Document Db Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_SERECT_MANAGER,
      label: 'AWS Secret Manager',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_TEXTRACT_ADAPTER,
      label: 'AWS Textract Adapter',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_TEXTRACT_ADAPTER_VERSION,
      label: 'AWS Textract Adapter Version',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_ENTITIES_DETECTION_V2_JOB,
      label: 'AWS Comprehend Medical Entities Dection V2 Job',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_ICD10CM_INFERENCE_JOB,
      label: 'AWS Comprehend Medical ICD10CM Inference Job',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_PHI_DETECTION_JOB,
      label: 'AWS Comprehend Medical PHI Detection Job',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_RXNORM_INFERENCE_JOB,
      label: 'AWS Comprehend Medical Rx Norm Inference Job',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_SNOMEDCT_INFERENCE_JOB,
      label: 'AWS Comprehend Medical SNOMEDCT Inference Job',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ORGANIZATIONS_ACCOUNT,
      label: 'AWS Organizations Account',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ORGANIZATIONS_POLICY,
      label: 'AWS Organizations Policy',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ORGANIZATIONS_ROOT,
      label: 'AWS Organizations Root',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_ORGANIZATIONS_UNIT,
      label: 'AWS Organizations Unit',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_WAF_V2_IPSET,
      label: 'AWS WAF V2 IPSet',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_WAF_V2_WEB_ACL,
      label: 'AWS WAF V2 WebACL',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_WAF_V2_RULE_GROUP,
      label: 'AWS WAF V2 RuleGroup',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_WAF_V2_REGEX_PATTERN_SET,
      label: 'AWS WAF V2 Regex Pattern Set',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_DOMAIN,
      label: 'AWS Open Search Domain',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_PACKAGE,
      label: 'AWS Open Search Package',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_VPC_ENDPOINT,
      label: 'AWS Open Search VPC Endpoint',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_RESVERVED_INSTANCE,
      label: 'AWS Open Search Reserved Instance',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_COLLECTION,
      label: 'AWS Open Search Serverless Collection',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_SAML_AUTH,
      label: 'AWS Open Search Serverless SAML Auth',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_ACCESS_POLICY,
      label: 'AWS Open Search Serverless Access Policy',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_ENCRYPTION_POLICY,
      label: 'AWS Open Search Serverless Encryption Policy',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_NETWORK_POLICY,
      label: 'AWS Open Search Serverless Network Policy',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_LIFECYCLE_POLICY,
      label: 'AWS Open Search Serverless Lifecycle Policy',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_VPC_ENDPOINT,
      label: 'AWS Open Search Serverless VPC Endpoint',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_GLUE_CONNECTION,
      label: 'AWS Glue Connection',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_GLUE_DATABASE,
      label: 'AWS Glue Database',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    // {
    //   name: ResourceTypeEnum.AWS_GLUE_TABLE,
    //   label: 'AWS Glue Table',
    //   categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    // },
    // {
    //   name: ResourceTypeEnum.AWS_GLUE_SCHEMA_REGISTRY,
    //   label: 'AWS Glue Schema Registries',
    //   categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    // },
    // {
    //   name: ResourceTypeEnum.AWS_GLUE_SCHEMA,
    //   label: 'AWS Glue Schema',
    //   categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    // },
    {
      name: ResourceTypeEnum.AWS_GLUE_CRAWLER,
      label: 'AWS Glue Crawler',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_GLUE_JOB,
      label: 'AWS Glue Job',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_GLUE_TRIGGER,
      label: 'AWS Glue Trigger',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER,
      label: 'AWS Redshift Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_PARAMETER_GROUP,
      label: 'AWS Redshift Cluster Paramater Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SECURITY_GROUP,
      label: 'AWS Redshift Cluster Security Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SUBNET_GROUP,
      label: 'AWS Redshift Cluster Subnet Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_REDSHIFT_HSM_CLIENT_CERTIFICATE,
      label: 'AWS Redshift HSM Client Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DMS_CERTIFICATE,
      label: 'AWS DMS Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DMS_CERTIFICATE,
      label: 'AWS DMS Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DMS_ENDPOINT,
      label: 'AWS DMS Endpoint',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DMS_EVENT_SUBSCRIPTION,
      label: 'AWS DMS Subscription',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DMS_REPLICATION_INSTANCE,
      label: 'AWS DMS Replication Instance',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DMS_REPLICATION_SUBNET_GROUP,
      label: 'AWS DMS Replication Subnet Group',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    {
      name: ResourceTypeEnum.AWS_DMS_REPLICATION_TASK,
      label: 'AWS DMS Replication Task',
      categoryId: RESOURCE_CATEGORY_IDS.PLATFORM,
    },
    // ===================================================
    // GCP new flow
    {
      name: ResourceTypeEnum.IDENTITY_ACCESS_LEVEL,
      label: 'Access Level',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.IDENTITY_ACCESS_POLICY,
      label: 'Access Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.IDENTITY_SERVICE_PERIMETER,
      label: 'Service Perimeter',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ALLOYDB_BACKUP,
      label: 'Backup',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ALLOYDB_CLUSTER,
      label: 'Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ALLOYDB_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APIGATEWAY_API,
      label: 'Api',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APIGATEWAY_API_CONFIG,
      label: 'Api Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APIGATEWAY_GATEWAY,
      label: 'Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APIKEYS_KEY,
      label: 'Key',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APPENGINE_APPLICATION,
      label: 'Application',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APPENGINE_SERVICE,
      label: 'Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APPENGINE_VERSION,
      label: 'Version',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_AUTH_CONFIG,
      label: 'Auth Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_CERTIFICATE,
      label: 'Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_EXECUTION,
      label: 'Execution',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_INTEGRATION,
      label: 'Integration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_INTEGRATION_VERSION,
      label: 'Integration Version',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_SFDC_CHANNEL,
      label: 'Sfdc Channel',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_SFDC_INSTANCE,
      label: 'Sfdc Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.INTEGRATIONS_SUSPENSION,
      label: 'Suspension',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ARTIFACTREGISTRY_DOCKER_IMAGE,
      label: 'Docker Image',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ARTIFACTREGISTRY_MAVEN_ARTIFACT,
      label: 'Maven Artifact',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ARTIFACTREGISTRY_NPM_PACKAGE,
      label: 'Npm Package',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ARTIFACTREGISTRY_PYTHON_PACKAGE,
      label: 'Python Package',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ARTIFACTREGISTRY_REPOSITORY,
      label: 'Repository',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ASSUREDWORKLOADS_WORKLOAD,
      label: 'Workload',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEBACKUP_BACKUP,
      label: 'Backup',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEBACKUP_BACKUP_PLAN,
      label: 'Backup Plan',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEBACKUP_RESTORE,
      label: 'Restore',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEBACKUP_RESTORE_PLAN,
      label: 'Restore Plan',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEBACKUP_VOLUME_BACKUP,
      label: 'Volume Backup',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEBACKUP_VOLUME_RESTORE,
      label: 'Volume Restore',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BEYONDCORP_APP_CONNECTION,
      label: 'App Connection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BEYONDCORP_APP_CONNECTOR,
      label: 'App Connector',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BEYONDCORP_APP_GATEWAY,
      label: 'App Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BEYONDCORP_CLIENT_CONNECTOR_SERVICE,
      label: 'Client Connector Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BEYONDCORP_CLIENT_GATEWAY,
      label: 'Client Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGQUERY_DATASET,
      label: 'Dataset',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGQUERY_MODEL,
      label: 'Model',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGQUERY_TABLE,
      label: 'Table',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGQUERYDATATRANSFER_TRANSFER_CONFIG,
      label: 'Transfer Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGQUERYMIGRATION_MIGRATION_WORKFLOW,
      label: 'Migration Workflow',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PRIVATECA_CA_POOL,
      label: 'Ca Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PRIVATECA_CERTIFICATE,
      label: 'Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PRIVATECA_CERTIFICATE_AUTHORITY,
      label: 'Certificate Authority',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PRIVATECA_CERTIFICATE_REVOCATION_LIST,
      label: 'Certificate Revocation List',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PRIVATECA_CERTIFICATE_TEMPLATE,
      label: 'Certificate Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGTABLEADMIN_APP_PROFILE,
      label: 'App Profile',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGTABLEADMIN_BACKUP,
      label: 'Backup',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGTABLEADMIN_CLUSTER,
      label: 'Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGTABLEADMIN_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BIGTABLEADMIN_TABLE,
      label: 'Table',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDBILLING_BILLING_ACCOUNT,
      label: 'Billing Account',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDBILLING_PROJECT_BILLING_INFO,
      label: 'Project Billing Info',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPOSER_ENVIRONMENT,
      label: 'Environment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFUSION_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDDEPLOY_DELIVERY_PIPELINE,
      label: 'Delivery Pipeline',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDDEPLOY_RELEASE,
      label: 'Release',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDDEPLOY_ROLLOUT,
      label: 'Rollout',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDDEPLOY_TARGET,
      label: 'Target',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DNS_MANAGED_ZONE,
      label: 'Managed Zone',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DNS_POLICY,
      label: 'Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DOMAINS_REGISTRATION,
      label: 'Registration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDFUNCTIONS_CLOUD_FUNCTION,
      label: 'Cloud Function',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDFUNCTIONS_FUNCTION,
      label: 'Function',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.HEALTHCARE_CONSENT_STORE,
      label: 'Consent Store',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.HEALTHCARE_DATASET,
      label: 'Dataset',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.HEALTHCARE_DICOM_STORE,
      label: 'Dicom Store',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.HEALTHCARE_FHIR_STORE,
      label: 'Fhir Store',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.HEALTHCARE_HL7_V2_STORE,
      label: 'Hl7 V2 Store',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.IDS_ENDPOINT,
      label: 'Endpoint',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDKMS_CRYPTO_KEY,
      label: 'Crypto Key',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDKMS_CRYPTO_KEY_VERSION,
      label: 'Crypto Key Version',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDKMS_EKM_CONFIG,
      label: 'Ekm Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDKMS_EKM_CONNECTION,
      label: 'Ekm Connection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDKMS_IMPORT_JOB,
      label: 'Import Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDKMS_KEY_RING,
      label: 'Key Ring',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.LOGGING_LOG_BUCKET,
      label: 'Log Bucket',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.LOGGING_LOG_METRIC,
      label: 'Log Metric',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.LOGGING_LOG_SINK,
      label: 'Log Sink',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MONITORING_ALERT_POLICY,
      label: 'Alert Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.OSCONFIG_O_S_POLICY_ASSIGNMENT,
      label: 'O S Policy Assignment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.OSCONFIG_O_S_POLICY_ASSIGNMENT_REPORT,
      label: 'O S Policy Assignment Report',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.OSCONFIG_PATCH_DEPLOYMENT,
      label: 'Patch Deployment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.OSCONFIG_VULNERABILITY_REPORT,
      label: 'Vulnerability Report',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RUN_DOMAIN_MAPPING,
      label: 'Domain Mapping',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RUN_EXECUTION,
      label: 'Execution',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RUN_JOB,
      label: 'Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RUN_REVISION,
      label: 'Revision',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RUN_SERVICE,
      label: 'Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPANNER_BACKUP,
      label: 'Backup',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPANNER_DATABASE,
      label: 'Database',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPANNER_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPANNER_INSTANCE_CONFIG,
      label: 'Instance Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SQLADMIN_BACKUP_RUN,
      label: 'Backup Run',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SQLADMIN_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.STORAGE_BUCKET,
      label: 'Bucket',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDTASKS_QUEUE,
      label: 'Queue',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.TPU_NODE,
      label: 'Node',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WORKSTATIONS_WORKSTATION_CLUSTER,
      label: 'Workstation Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WORKSTATIONS_WORKSTATION_CONFIG,
      label: 'Workstation Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WORKSTATIONS_WORKSTATION,
      label: 'Workstation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_AUTOSCALER,
      label: 'Autoscaler',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_ADDRESS,
      label: 'Address',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_BACKEND_BUCKET,
      label: 'Backend Bucket',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_BACKEND_SERVICE,
      label: 'Backend Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_COMMITMENT,
      label: 'Commitment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_DISK,
      label: 'Disk',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_EXTERNAL_VPN_GATEWAY,
      label: 'External Vpn Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_FIREWALL,
      label: 'Firewall',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_FIREWALL_POLICY,
      label: 'Firewall Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_FORWARDING_RULE,
      label: 'Forwarding Rule',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_GLOBAL_ADDRESS,
      label: 'Global Address',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_GLOBAL_FORWARDING_RULE,
      label: 'Global Forwarding Rule',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_HEALTH_CHECK,
      label: 'Health Check',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_HTTP_HEALTH_CHECK,
      label: 'Http Health Check',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_HTTPS_HEALTH_CHECK,
      label: 'Https Health Check',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_IMAGE,
      label: 'Image',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_INSTANCE_GROUP,
      label: 'Instance Group',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_INSTANCE_GROUP_MANAGER,
      label: 'Instance Group Manager',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_INSTANCE_TEMPLATE,
      label: 'Instance Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_INTERCONNECT,
      label: 'Interconnect',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_INTERCONNECT_ATTACHMENT,
      label: 'Interconnect Attachment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_LICENSE,
      label: 'License',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_MACHINE_IMAGE,
      label: 'Machine Image',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_NETWORK,
      label: 'Network',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_NETWORK_ENDPOINT_GROUP,
      label: 'Network Endpoint Group',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_NODE_GROUP,
      label: 'Node Group',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_NODE_TEMPLATE,
      label: 'Node Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_PACKET_MIRRORING,
      label: 'Packet Mirroring',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_PROJECT,
      label: 'Compute Project',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_PUBLIC_DELEGATED_PREFIX,
      label: 'Public Delegated Prefix',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_REGION_BACKEND_SERVICE,
      label: 'Region Backend Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_REGION_DISK,
      label: 'Region Disk',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_RESERVATION,
      label: 'Reservation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_RESOURCE_POLICY,
      label: 'Resource Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_ROUTE,
      label: 'Route',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_ROUTER,
      label: 'Router',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_SECURITY_POLICY,
      label: 'Security Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_SNAPSHOT,
      label: 'Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_SSL_CERTIFICATE,
      label: 'Ssl Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_SSL_POLICY,
      label: 'Ssl Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_SUBNETWORK,
      label: 'Subnetwork',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_SERVICE_ATTACHMENT,
      label: 'Service Attachment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_TARGET_HTTP_PROXY,
      label: 'Target Http Proxy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_TARGET_HTTPS_PROXY,
      label: 'Target Https Proxy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_TARGET_INSTANCE,
      label: 'Target Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_TARGET_POOL,
      label: 'Target Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_TARGET_TCP_PROXY,
      label: 'Target Tcp Proxy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_TARGET_SSL_PROXY,
      label: 'Target Ssl Proxy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_TARGET_VPN_GATEWAY,
      label: 'Target Vpn Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_URL_MAP,
      label: 'Url Map',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_VPN_GATEWAY,
      label: 'Vpn Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.COMPUTE_VPN_TUNNEL,
      label: 'Vpn Tunnel',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CONTACTCENTERINSIGHTS_ISSUE_MODEL,
      label: 'Issue Model',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CONTACTCENTERINSIGHTS_PHRASE_MATCHER,
      label: 'Phrase Matcher',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CONTACTCENTERINSIGHTS_VIEW,
      label: 'View',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CONTAINERREGISTRY_IMAGE,
      label: 'Image',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAMIGRATION_CONNECTION_PROFILE,
      label: 'Connection Profile',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAMIGRATION_MIGRATION_JOB,
      label: 'Migration Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAMIGRATION_PRIVATE_CONNECTION,
      label: 'Private Connection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFLOW_JOB,
      label: 'Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFORM_COMPILATION_RESULT,
      label: 'Compilation Result',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFORM_RELEASE_CONFIG,
      label: 'Release Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFORM_REPOSITORY,
      label: 'Repository',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFORM_WORKFLOW_CONFIG,
      label: 'Workflow Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFORM_WORKFLOW_INVOCATION,
      label: 'Workflow Invocation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAFORM_WORKSPACE,
      label: 'Workspace',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPLEX_ASSET,
      label: 'Asset',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPLEX_DATA_SCAN,
      label: 'Data Scan',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPLEX_ENVIRONMENT,
      label: 'Environment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPLEX_LAKE,
      label: 'Lake',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPLEX_TASK,
      label: 'Task',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPLEX_ZONE,
      label: 'Zone',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPROC_AUTOSCALING_POLICY,
      label: 'Autoscaling Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPROC_BATCH,
      label: 'Batch',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPROC_CLUSTER,
      label: 'Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPROC_JOB,
      label: 'Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATAPROC_WORKFLOW_TEMPLATE,
      label: 'Workflow Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.METASTORE_BACKUP,
      label: 'Backup',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.METASTORE_METADATA_IMPORT,
      label: 'Metadata Import',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.METASTORE_SERVICE,
      label: 'Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATASTREAM_CONNECTION_PROFILE,
      label: 'Connection Profile',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATASTREAM_PRIVATE_CONNECTION,
      label: 'Private Connection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DATASTREAM_STREAM,
      label: 'Stream',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DIALOGFLOW_AGENT,
      label: 'Agent',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DIALOGFLOW_LOCATION_SETTINGS,
      label: 'Location Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DIALOGFLOW_CONVERSATION_PROFILE,
      label: 'Conversation Profile',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DIALOGFLOW_KNOWLEDGE_BASE,
      label: 'Knowledge Base',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DISCOVERYENGINE_COLLECTION,
      label: 'Collection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DISCOVERYENGINE_DATA_STORE,
      label: 'Data Store',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DOCUMENTAI_HUMAN_REVIEW_CONFIG,
      label: 'Human Review Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DOCUMENTAI_LABELER_POOL,
      label: 'Labeler Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DOCUMENTAI_PROCESSOR,
      label: 'Processor',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DOCUMENTAI_PROCESSOR_VERSION,
      label: 'Processor Version',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.EVENTARC_TRIGGER,
      label: 'Trigger',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FILE_BACKUP,
      label: 'Backup',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FILE_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FILE_SNAPSHOT,
      label: 'Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FINANCIALSERVICES_BACKTEST_RESULT,
      label: 'Backtest Result',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FINANCIALSERVICES_DATASET,
      label: 'Dataset',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FINANCIALSERVICES_ENGINE_CONFIG,
      label: 'Engine Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FINANCIALSERVICES_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FINANCIALSERVICES_MODEL,
      label: 'Model',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FINANCIALSERVICES_PREDICTION_RESULT,
      label: 'Prediction Result',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.FIRESTORE_DATABASE,
      label: 'Database',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETAPP_STORAGE_POOL,
      label: 'Storage Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETAPP_VOLUME,
      label: 'Volume',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETAPP_SNAPSHOT,
      label: 'Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETAPP_ACTIVE_DIRECTORY,
      label: 'Active Directory',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETAPP_KMS_CONFIG,
      label: 'Kms Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETAPP_REPLICATION,
      label: 'Replication',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_EXTERNAL_ACCESS_RULE,
      label: 'External Access Rule',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_EXTERNAL_ADDRESS,
      label: 'External Address',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_NETWORK_PEERING,
      label: 'Network Peering',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_NETWORK_POLICY,
      label: 'Network Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_PRIVATE_CLOUD,
      label: 'Private Cloud',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_CLUSTER,
      label: 'Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_PRIVATE_CONNECTION,
      label: 'Private Connection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VMWAREENGINE_VMWARE_ENGINE_NETWORK,
      label: 'Vmware Engine Network',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CONTAINER_CLUSTER,
      label: 'Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CONTAINER_NODE_POOL,
      label: 'Node Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.EXTENSIONS_INGRESS,
      label: 'Ingress',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKING_INGRESS,
      label: 'Ingress',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ADMISSIONREGISTRATION_MUTATING_WEBHOOK_CONFIGURATION,
      label: 'Mutating Webhook Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ADMISSIONREGISTRATION_VALIDATING_WEBHOOK_CONFIGURATION,
      label: 'Validating Webhook Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APPS_DAEMON_SET,
      label: 'Daemon Set',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APPS_DEPLOYMENT,
      label: 'Deployment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APPS_REPLICA_SET,
      label: 'Replica Set',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.APPS_STATEFUL_SET,
      label: 'Stateful Set',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AUTOSCALING_HORIZONTAL_POD_AUTOSCALER,
      label: 'Horizontal Pod Autoscaler',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BATCH_CRON_JOB,
      label: 'Cron Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.BATCH_JOB,
      label: 'Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_NODE,
      label: 'Node',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_NAMESPACE,
      label: 'Namespace',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_PERSISTENT_VOLUME,
      label: 'Persistent Volume',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_PERSISTENT_VOLUME_CLAIM,
      label: 'Persistent Volume Claim',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_POD,
      label: 'Pod',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_POD_TEMPLATE,
      label: 'Pod Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_REPLICATION_CONTROLLER,
      label: 'Replication Controller',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_RESOURCE_QUOTA,
      label: 'Resource Quota',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_SECRET,
      label: 'Secret',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_SERVICE,
      label: 'Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.K8S_SERVICE_ACCOUNT,
      label: 'Service Account',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKING_NETWORK_POLICY,
      label: 'Network Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.POLICY_POD_DISRUPTION_BUDGET,
      label: 'Pod Disruption Budget',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RBAC_CLUSTER_ROLE,
      label: 'Cluster Role',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RBAC_CLUSTER_ROLE_BINDING,
      label: 'Cluster Role Binding',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RBAC_ROLE,
      label: 'Role',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.RBAC_ROLE_BINDING,
      label: 'Role Binding',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.STORAGE_STORAGE_CLASS,
      label: 'Storage Class',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEMULTICLOUD_ATTACHED_CLUSTER,
      label: 'Attached Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEMULTICLOUD_AWS_CLUSTER,
      label: 'Aws Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEMULTICLOUD_AWS_NODE_POOL,
      label: 'Aws Node Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEMULTICLOUD_AZURE_CLIENT,
      label: 'Azure Client',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEMULTICLOUD_AZURE_CLUSTER,
      label: 'Azure Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEMULTICLOUD_AZURE_NODE_POOL,
      label: 'Azure Node Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ANTHOS_CONNECTED_CLUSTER,
      label: 'Connected Cluster',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEHUB_MEMBERSHIP,
      label: 'Membership',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GKEHUB_FEATURE,
      label: 'Feature',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.IAM_ROLE,
      label: 'Role',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_IAM_INSTANCE_PROFILE,
      label: 'Aws IAM Instance Profile',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.IAM_SERVICE_ACCOUNT,
      label: 'Service Account',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.IAM_SERVICE_ACCOUNT_KEY,
      label: 'Service Account Key',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.IAM_POLICY_V2,
      label: 'Policy V2',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CONNECTORS_CONNECTION,
      label: 'Connection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.LOOKER_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MANAGEDIDENTITIES_DOMAIN,
      label: 'Domain',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MEMCACHE_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.REDIS_INSTANCE,
      label: 'Instance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKCONNECTIVITY_HUB,
      label: 'Hub',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKCONNECTIVITY_POLICY_BASED_ROUTE,
      label: 'Policy Based Route',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKCONNECTIVITY_SPOKE,
      label: 'Spoke',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKMANAGEMENT_CONNECTIVITY_TEST,
      label: 'Connectivity Test',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_EDGE_CACHE_KEYSET,
      label: 'Edge Cache Keyset',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_EDGE_CACHE_ORIGIN,
      label: 'Edge Cache Origin',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_EDGE_CACHE_SERVICE,
      label: 'Edge Cache Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_ENDPOINT_POLICY,
      label: 'Endpoint Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_GATEWAY,
      label: 'Gateway',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_GRPC_ROUTE,
      label: 'Grpc Route',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_HTTP_ROUTE,
      label: 'Http Route',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_MESH,
      label: 'Mesh',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_SERVICE_BINDING,
      label: 'Service Binding',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_TCP_ROUTE,
      label: 'Tcp Route',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NETWORKSERVICES_TLS_ROUTE,
      label: 'Tls Route',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ORGPOLICY_POLICY,
      label: 'Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ORGPOLICY_CUSTOM_CONSTRAINT,
      label: 'Custom Constraint',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PUBSUB_SNAPSHOT,
      label: 'Snapshot',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PUBSUB_SUBSCRIPTION,
      label: 'Subscription',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PUBSUB_TOPIC,
      label: 'Topic',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDRESOURCEMANAGER_FOLDER,
      label: 'Folder',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDRESOURCEMANAGER_ORGANIZATION,
      label: 'Organization',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDRESOURCEMANAGER_PROJECT,
      label: 'Project',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDRESOURCEMANAGER_TAG_BINDING,
      label: 'Tag Binding',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDRESOURCEMANAGER_TAG_KEY,
      label: 'Tag Key',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CLOUDRESOURCEMANAGER_TAG_VALUE,
      label: 'Tag Value',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SECRETMANAGER_SECRET,
      label: 'Secret',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SECRETMANAGER_SECRET_VERSION,
      label: 'Secret Version',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DLP_DEIDENTIFY_TEMPLATE,
      label: 'Deidentify Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DLP_DLP_JOB,
      label: 'Dlp Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DLP_INSPECT_TEMPLATE,
      label: 'Inspect Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DLP_JOB_TRIGGER,
      label: 'Job Trigger',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DLP_STORED_INFO_TYPE,
      label: 'Stored Info Type',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.VPCACCESS_CONNECTOR,
      label: 'Connector',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SERVICEDIRECTORY_ENDPOINT,
      label: 'Endpoint',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SERVICEDIRECTORY_NAMESPACE,
      label: 'Namespace',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SERVICEDIRECTORY_SERVICE,
      label: 'Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SERVICEMANAGEMENT_MANAGED_SERVICE,
      label: 'Managed Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SERVICEUSAGE_SERVICE,
      label: 'Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPEECH_CONFIG,
      label: 'Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPEECH_CUSTOM_CLASS,
      label: 'Custom Class',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPEECH_PHRASE_SET,
      label: 'Phrase Set',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPEECH_RECOGNIZER,
      label: 'Recognizer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPEAKERID_SETTINGS,
      label: 'Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPEAKERID_SPEAKER,
      label: 'Speaker',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SPEAKERID_PHRASE,
      label: 'Phrase',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.TRANSCODER_JOB,
      label: 'Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.TRANSCODER_JOB_TEMPLATE,
      label: 'Job Template',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_BATCH_PREDICTION_JOB,
      label: 'Batch Prediction Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_CUSTOM_JOB,
      label: 'Custom Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_DATA_LABELING_JOB,
      label: 'Data Labeling Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_DATASET,
      label: 'Dataset',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_ENDPOINT,
      label: 'Endpoint',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_FEATURESTORE,
      label: 'Featurestore',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_HYPERPARAMETER_TUNING_JOB,
      label: 'Hyperparameter Tuning Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_METADATA_STORE,
      label: 'Metadata Store',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_MODEL,
      label: 'Model',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_MODEL_DEPLOYMENT_MONITORING_JOB,
      label: 'Model Deployment Monitoring Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_NAS_JOB,
      label: 'Nas Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_PIPELINE_JOB,
      label: 'Pipeline Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_SPECIALIST_POOL,
      label: 'Specialist Pool',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_TENSORBOARD,
      label: 'Tensorboard',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AIPLATFORM_TRAINING_PIPELINE,
      label: 'Training Pipeline',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WORKFLOWS_WORKFLOW,
      label: 'Workflow',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DISK_USED_PERCENT,
      label: 'Volume Usage',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    {
      name: ResourceTypeEnum.DISK_THROUGHPUT,
      label: 'Volume Throughtput',
      categoryId: RESOURCE_CATEGORY_IDS.METRICS,
    },
    // AZURE service
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_STORAGETASKASSIGNMENTS,
      label: 'Storage Storage Accounts Storage Task Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_ENCRYPTIONSCOPES,
      label: 'Storage Storage Accounts Encryption Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_DELETEDACCOUNTS,
      label: 'Storage Deleted Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_LOCATIONS_DELETEDACCOUNTS,
      label: 'Storage Locations Deleted Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS,
      label: 'Storage Storage Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGETASKS,
      label: 'Storage Storage Tasks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_OPERATIONS,
      label: 'Storage Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_LOCATIONS_ASYNCOPERATIONS,
      label: 'Storage Locations Asyncoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_LISTACCOUNTSAS,
      label: 'Storage Storage Accounts List Account Sas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_LISTSERVICESAS,
      label: 'Storage Storage Accounts List Service Sas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_BLOBSERVICES,
      label: 'Storage Storage Accounts Blob Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_TABLESERVICES,
      label: 'Storage Storage Accounts Table Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_QUEUESERVICES,
      label: 'Storage Storage Accounts Queue Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_FILESERVICES,
      label: 'Storage Storage Accounts File Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_LOCATIONS,
      label: 'Storage Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_LOCATIONS_USAGES,
      label: 'Storage Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'Storage Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_USAGES,
      label: 'Storage Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_CHECKNAMEAVAILABILITY,
      label: 'Storage Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Storage Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_SERVICES,
      label: 'Storage Storage Accounts Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_STORAGEACCOUNTS_SERVICES_METRICDEFINITIONS,
      label: 'Storage Storage Accounts Services Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGE_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'Storage Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDSHELL_OPERATIONS,
      label: 'CloudShell Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEHEALTH_AVAILABILITYSTATUSES,
      label: 'ResourceHealth Availability Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEHEALTH_CHILDAVAILABILITYSTATUSES,
      label: 'ResourceHealth Child Availability Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEHEALTH_CHILDRESOURCES,
      label: 'ResourceHealth Child Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEHEALTH_EVENTS,
      label: 'ResourceHealth Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEHEALTH_METADATA,
      label: 'ResourceHealth Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEHEALTH_EMERGINGISSUES,
      label: 'ResourceHealth Emergingissues',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEHEALTH_OPERATIONS,
      label: 'ResourceHealth Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_VAULTS,
      label: 'KeyVault Vaults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_VAULTS_SECRETS,
      label: 'KeyVault Vaults Secrets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_VAULTS_ACCESSPOLICIES,
      label: 'KeyVault Vaults Access Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_OPERATIONS,
      label: 'KeyVault Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_CHECKNAMEAVAILABILITY,
      label: 'KeyVault Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_DELETEDVAULTS,
      label: 'KeyVault Deleted Vaults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_LOCATIONS,
      label: 'KeyVault Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'KeyVault Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_LOCATIONS_DELETEDVAULTS,
      label: 'KeyVault Locations Deleted Vaults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'KeyVault Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_LOCATIONS_OPERATIONRESULTS,
      label: 'KeyVault Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_VAULTS_EVENTGRIDFILTERS,
      label: 'KeyVault Vaults Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_MANAGEDHSMS,
      label: 'KeyVault Managed H S Ms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_DELETEDMANAGEDHSMS,
      label: 'KeyVault Deleted Managed H S Ms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_LOCATIONS_DELETEDMANAGEDHSMS,
      label: 'KeyVault Locations Deleted Managed H S Ms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_LOCATIONS_MANAGEDHSMOPERATIONRESULTS,
      label: 'KeyVault Locations Managed Hsm Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_MANAGEDHSMS_KEYS,
      label: 'KeyVault Managed H S Ms Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_MANAGEDHSMS_KEYS_VERSIONS,
      label: 'KeyVault Managed H S Ms Keys Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_CHECKMHSMNAMEAVAILABILITY,
      label: 'KeyVault Check Mhsm Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_VAULTS_KEYS,
      label: 'KeyVault Vaults Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KEYVAULT_VAULTS_KEYS_VERSIONS,
      label: 'KeyVault Vaults Keys Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESOURCEPROVIDERS,
      label: 'Capacity Resource Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESOURCEPROVIDERS_LOCATIONS,
      label: 'Capacity Resource Providers Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESOURCEPROVIDERS_LOCATIONS_SERVICELIMITS,
      label: 'Capacity Resource Providers Locations Service Limits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESOURCEPROVIDERS_LOCATIONS_SERVICELIMITSREQUESTS,
      label: 'Capacity Resource Providers Locations Service Limits Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESOURCES,
      label: 'Capacity Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS,
      label: 'Capacity Reservation Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_RESERVATIONS,
      label: 'Capacity Reservation Orders Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_LISTBENEFITS,
      label: 'Capacity Listbenefits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONS,
      label: 'Capacity Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_RESERVATIONS_REVISIONS,
      label: 'Capacity Reservation Orders Reservations Revisions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_OPERATIONS,
      label: 'Capacity Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CATALOGS,
      label: 'Capacity Catalogs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_APPLIEDRESERVATIONS,
      label: 'Capacity Applied Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CHECKOFFERS,
      label: 'Capacity Check Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CHECKSCOPES,
      label: 'Capacity Check Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CALCULATEPRICE,
      label: 'Capacity Calculate Price',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CALCULATEEXCHANGE,
      label: 'Capacity Calculate Exchange',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_EXCHANGE,
      label: 'Capacity Exchange',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_CALCULATEREFUND,
      label: 'Capacity Reservation Orders Calculate Refund',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_RETURN,
      label: 'Capacity Reservation Orders Return',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_SPLIT,
      label: 'Capacity Reservation Orders Split',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_MERGE,
      label: 'Capacity Reservation Orders Merge',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_SWAP,
      label: 'Capacity Reservation Orders Swap',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_CHANGEDIRECTORY,
      label: 'Capacity Reservation Orders Change Directory',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_VALIDATERESERVATIONORDER,
      label: 'Capacity Validate Reservation Order',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_AVAILABLESCOPES,
      label: 'Capacity Reservation Orders Available Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_RESERVATIONORDERS_RESERVATIONS_AVAILABLESCOPES,
      label: 'Capacity Reservation Orders Reservations Available Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_COMMERCIALRESERVATIONORDERS,
      label: 'Capacity Commercial Reservation Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CALCULATEPURCHASEPRICE,
      label: 'Capacity Calculate Purchase Price',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_PLACEPURCHASEORDER,
      label: 'Capacity Place Purchase Order',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CHECKPURCHASESTATUS,
      label: 'Capacity Check Purchase Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_OWNRESERVATIONS,
      label: 'Capacity Own Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_OPERATIONRESULTS,
      label: 'Capacity Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_LISTSKUS,
      label: 'Capacity List Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CAPACITY_CHECKBENEFITSCOPES,
      label: 'Capacity Check Benefit Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAAS_APPLICATIONS,
      label: 'SaaS Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAAS_CHECKNAMEAVAILABILITY,
      label: 'SaaS Checknameavailability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAAS_SAASRESOURCES,
      label: 'SaaS Saasresources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAAS_OPERATIONRESULTS,
      label: 'SaaS Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAAS_OPERATIONS,
      label: 'SaaS Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAAS_RESOURCES,
      label: 'SaaS Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_WORKSPACES,
      label: 'DesktopVirtualization Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_APPLICATIONGROUPS,
      label: 'DesktopVirtualization Applicationgroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_APPLICATIONGROUPS_APPLICATIONS,
      label: 'DesktopVirtualization Applicationgroups Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_APPLICATIONGROUPS_DESKTOPS,
      label: 'DesktopVirtualization Applicationgroups Desktops',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_APPLICATIONGROUPS_STARTMENUITEMS,
      label: 'DesktopVirtualization Applicationgroups Startmenuitems',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_HOSTPOOLS,
      label: 'DesktopVirtualization Hostpools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_HOSTPOOLS_MSIXPACKAGES,
      label: 'DesktopVirtualization Hostpools Msixpackages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_HOSTPOOLS_SESSIONHOSTS,
      label: 'DesktopVirtualization Hostpools Sessionhosts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_HOSTPOOLS_SESSIONHOSTS_USERSESSIONS,
      label: 'DesktopVirtualization Hostpools Sessionhosts Usersessions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_HOSTPOOLS_USERSESSIONS,
      label: 'DesktopVirtualization Hostpools Usersessions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_SCALINGPLANS,
      label: 'DesktopVirtualization Scalingplans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_APPATTACHPACKAGES,
      label: 'DesktopVirtualization Appattachpackages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DESKTOPVIRTUALIZATION_OPERATIONS,
      label: 'DesktopVirtualization Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDIDENTITY_IDENTITIES,
      label: 'ManagedIdentity  Identities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDIDENTITY_USERASSIGNEDIDENTITIES,
      label: 'ManagedIdentity User Assigned Identities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDIDENTITY_OPERATIONS,
      label: 'ManagedIdentity Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDIDENTITY_USERASSIGNEDIDENTITIES_FEDERATEDIDENTITYCREDENTIALS,
      label:
        'ManagedIdentity User Assigned Identities Federated Identity Credentials',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS,
      label: 'insights Components',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_QUERY,
      label: 'insights Components Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_METADATA,
      label: 'insights Components Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_METRICS,
      label: 'insights Components Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_EVENTS,
      label: 'insights Components Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_SYNTHETICMONITORLOCATIONS,
      label: 'insights Components Syntheticmonitorlocations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_ANALYTICSITEMS,
      label: 'insights Components Analytics Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_WEBTESTS,
      label: 'insights Components Webtests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_WORKITEMCONFIGS,
      label: 'insights Components Work Item Configs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_MYFAVORITES,
      label: 'insights Components My Favorites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_OPERATIONS,
      label: 'insights Components Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_EXPORTCONFIGURATION,
      label: 'insights Components Export Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_PURGE,
      label: 'insights Components Purge',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_API,
      label: 'insights Components Api',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_AGGREGATE,
      label: 'insights Components Aggregate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_METRICDEFINITIONS,
      label: 'insights Components Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_EXTENDQUERIES,
      label: 'insights Components Extend Queries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_APIKEYS,
      label: 'insights Components Api Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_MYANALYTICSITEMS,
      label: 'insights Components My Analytics Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_FAVORITES,
      label: 'insights Components Favorites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_DEFAULTWORKITEMCONFIG,
      label: 'insights Components Default Work Item Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_ANNOTATIONS,
      label: 'insights Components Annotations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_PROACTIVEDETECTIONCONFIGS,
      label: 'insights Components Proactive Detection Configs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_MOVE,
      label: 'insights Components Move',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_CURRENTBILLINGFEATURES,
      label: 'insights Components Current Billing Features',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_QUOTASTATUS,
      label: 'insights Components Quota Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_FEATURECAPABILITIES,
      label: 'insights Components Feature Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_GETAVAILABLEBILLINGFEATURES,
      label: 'insights Components Get Available Billing Features',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_WEBTESTS,
      label: 'insights Webtests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_WEBTESTS_GETTESTRESULTFILE,
      label: 'insights Webtests Get Test Result File',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_SCHEDULEDQUERYRULES,
      label: 'insights Scheduledqueryrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_PRICINGPLANS,
      label: 'insights Components Pricing Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_MIGRATETONEWPRICINGMODEL,
      label: 'insights Migrate To New Pricing Model',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_ROLLBACKTOLEGACYPRICINGMODEL,
      label: 'insights Rollback To Legacy Pricing Model',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_LISTMIGRATIONDATE,
      label: 'insights List Migrationdate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_LOGPROFILES,
      label: 'insights Logprofiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_MIGRATEALERTRULES,
      label: 'insights Migratealertrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_METRICALERTS,
      label: 'insights Metricalerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_ALERTRULES,
      label: 'insights Alertrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_AUTOSCALESETTINGS,
      label: 'insights Autoscalesettings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_EVENTTYPES,
      label: 'insights Eventtypes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_LOCATIONS,
      label: 'insights Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_LOCATIONS_OPERATIONRESULTS,
      label: 'insights Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_VMINSIGHTSONBOARDINGSTATUSES,
      label: 'insights Vm Insights Onboarding Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_OPERATIONS,
      label: 'insights Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_DIAGNOSTICSETTINGS,
      label: 'insights Diagnostic Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_DIAGNOSTICSETTINGSCATEGORIES,
      label: 'insights Diagnostic Settings Categories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_EXTENDEDDIAGNOSTICSETTINGS,
      label: 'insights Extended Diagnostic Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_METRICDEFINITIONS,
      label: 'insights Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_LOGDEFINITIONS,
      label: 'insights Log Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_EVENTCATEGORIES,
      label: 'insights Event Categories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_METRICS,
      label: 'insights Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_METRICBATCH,
      label: 'insights Metricbatch',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_METRICNAMESPACES,
      label: 'insights Metric Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_NOTIFICATIONSTATUS,
      label: 'insights Notificationstatus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_CREATENOTIFICATIONS,
      label: 'insights Createnotifications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_TENANTACTIONGROUPS,
      label: 'insights Tenantactiongroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_ACTIONGROUPS,
      label: 'insights Actiongroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_ACTIVITYLOGALERTS,
      label: 'insights Activity Log Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_METRICBASELINES,
      label: 'insights Metricbaselines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_WORKBOOKS,
      label: 'insights Workbooks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_WORKBOOKTEMPLATES,
      label: 'insights Workbooktemplates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_MYWORKBOOKS,
      label: 'insights My Workbooks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_LOGS,
      label: 'insights Logs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_TRANSACTIONS,
      label: 'insights Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_TOPOLOGY,
      label: 'insights Topology',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_GENERATELIVETOKEN,
      label: 'insights Generate Live Token',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_MONITOREDOBJECTS,
      label: 'insights Monitored Objects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_DATACOLLECTIONRULES,
      label: 'insights Data Collection Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_DATACOLLECTIONRULEASSOCIATIONS,
      label: 'insights Data Collection Rule Associations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_DATACOLLECTIONENDPOINTS,
      label: 'insights Data Collection Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_DATACOLLECTIONENDPOINTS_SCOPEDPRIVATELINKPROXIES,
      label: 'insights Data Collection Endpoints Scoped Private Link Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_PRIVATELINKSCOPES,
      label: 'insights Private Link Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_PRIVATELINKSCOPES_PRIVATEENDPOINTCONNECTIONS,
      label: 'insights Private Link Scopes Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_PRIVATELINKSCOPES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'insights Private Link Scopes Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_PRIVATELINKSCOPES_SCOPEDRESOURCES,
      label: 'insights Private Link Scopes Scoped Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_COMPONENTS_LINKEDSTORAGEACCOUNTS,
      label: 'insights Components Linkedstorageaccounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_PRIVATELINKSCOPEOPERATIONSTATUSES,
      label: 'insights Private Link Scope Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INSIGHTS_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'insights Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_AVAILABILITYSETS,
      label: 'Compute Availability Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINES,
      label: 'Compute Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINES_EXTENSIONS,
      label: 'Compute Virtual Machines Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS,
      label: 'Compute Virtual Machine Scale Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_EXTENSIONS,
      label: 'Compute Virtual Machine Scale Sets Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_VIRTUALMACHINES,
      label: 'Compute Virtual Machine Scale Sets Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_VIRTUALMACHINES_EXTENSIONS,
      label: 'Compute Virtual Machine Scale Sets Virtual Machines Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_NETWORKINTERFACES,
      label: 'Compute Virtual Machine Scale Sets Network Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_VIRTUALMACHINES_NETWORKINTERFACES,
      label:
        'Compute Virtual Machine Scale Sets Virtual Machines Network Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_PUBLICIPADDRESSES,
      label: 'Compute Virtual Machine Scale Sets Public I P Addresses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS,
      label: 'Compute Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_OPERATIONS,
      label: 'Compute Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_VMSIZES,
      label: 'Compute Locations Vm Sizes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_RUNCOMMANDS,
      label: 'Compute Locations Run Commands',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_VIRTUALMACHINES,
      label: 'Compute Locations Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_VIRTUALMACHINESCALESETS,
      label: 'Compute Locations Virtual Machine Scale Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_PUBLISHERS,
      label: 'Compute Locations Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_OPERATIONS,
      label: 'Compute Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINES_RUNCOMMANDS,
      label: 'Compute Virtual Machines Run Commands',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_APPLICATIONS,
      label: 'Compute Virtual Machine Scale Sets Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINES_VMAPPLICATIONS,
      label: 'Compute Virtual Machines  V M Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_EDGEZONES,
      label: 'Compute Locations Edge Zones',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_EDGEZONES_VMIMAGES,
      label: 'Compute Locations Edge Zones Vmimages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_EDGEZONES_PUBLISHERS,
      label: 'Compute Locations Edge Zones Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_RESTOREPOINTCOLLECTIONS,
      label: 'Compute Restore Point Collections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_RESTOREPOINTCOLLECTIONS_RESTOREPOINTS,
      label: 'Compute Restore Point Collections Restore Points',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_PROXIMITYPLACEMENTGROUPS,
      label: 'Compute Proximity Placement Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_SSHPUBLICKEYS,
      label: 'Compute Ssh Public Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CAPACITYRESERVATIONGROUPS,
      label: 'Compute Capacity Reservation Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CAPACITYRESERVATIONGROUPS_CAPACITYRESERVATIONS,
      label: 'Compute Capacity Reservation Groups Capacity Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINES_METRICDEFINITIONS,
      label: 'Compute Virtual Machines Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_SPOTEVICTIONRATES,
      label: 'Compute Locations Spot Eviction Rates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_SPOTPRICEHISTORY,
      label: 'Compute Locations Spot Price History',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_RECOMMENDATIONS,
      label: 'Compute Locations Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_SHAREDGALLERIES,
      label: 'Compute Locations Shared Galleries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_COMMUNITYGALLERIES,
      label: 'Compute Locations Community Galleries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_SHAREDVMIMAGES,
      label: 'Compute Shared V M Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_SHAREDVMIMAGES_VERSIONS,
      label: 'Compute Shared V M Images Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_ARTIFACTPUBLISHERS,
      label: 'Compute Locations Artifact Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_CAPSOPERATIONS,
      label: 'Compute Locations Capsoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_GALLERIES,
      label: 'Compute Galleries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_GALLERIES_IMAGES,
      label: 'Compute Galleries Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_GALLERIES_IMAGES_VERSIONS,
      label: 'Compute Galleries Images Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_GALLERIES,
      label: 'Compute Locations Galleries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_GALLERIES_APPLICATIONS,
      label: 'Compute Galleries Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_GALLERIES_APPLICATIONS_VERSIONS,
      label: 'Compute Galleries Applications Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_DISKS,
      label: 'Compute Disks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_SNAPSHOTS,
      label: 'Compute Snapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_DISKOPERATIONS,
      label: 'Compute Locations Diskoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_DISKENCRYPTIONSETS,
      label: 'Compute Disk Encryption Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_DISKACCESSES,
      label: 'Compute Disk Accesses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_RESTOREPOINTCOLLECTIONS_RESTOREPOINTS_DISKRESTOREPOINTS,
      label:
        'Compute Restore Point Collections Restore Points Disk Restore Points',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_VIRTUALMACHINESCALESETS_DISKS,
      label: 'Compute Virtual Machine Scale Sets Disks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CLOUDSERVICES,
      label: 'Compute Cloud Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CLOUDSERVICES_ROLES,
      label: 'Compute Cloud Services Roles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CLOUDSERVICES_ROLEINSTANCES,
      label: 'Compute Cloud Services Role Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_CSOPERATIONS,
      label: 'Compute Locations Csoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_CLOUDSERVICEOSVERSIONS,
      label: 'Compute Locations Cloud Service Os Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_CLOUDSERVICEOSFAMILIES,
      label: 'Compute Locations Cloud Service Os Families',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CLOUDSERVICES_NETWORKINTERFACES,
      label: 'Compute Cloud Services Network Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CLOUDSERVICES_ROLEINSTANCES_NETWORKINTERFACES,
      label: 'Compute Cloud Services Role Instances Network Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_CLOUDSERVICES_PUBLICIPADDRESSES,
      label: 'Compute Cloud Services Public I P Addresses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_USAGES,
      label: 'Compute Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_IMAGES,
      label: 'Compute Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_DIAGNOSTICS,
      label: 'Compute Locations Diagnostics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_DIAGNOSTICOPERATIONS,
      label: 'Compute Locations Diagnostic Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_LOCATIONS_LOGANALYTICS,
      label: 'Compute Locations Log Analytics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_HOSTGROUPS,
      label: 'Compute Host Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMPUTE_HOSTGROUPS_HOSTS,
      label: 'Compute Host Groups Hosts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKGATEWAYS,
      label: 'Network Virtual Network Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCALNETWORKGATEWAYS,
      label: 'Network Local Network Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_CONNECTIONS,
      label: 'Network Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONGATEWAYS,
      label: 'Network Application Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_EXPRESSROUTECIRCUITS,
      label: 'Network Express Route Circuits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_EXPRESSROUTESERVICEPROVIDERS,
      label: 'Network Express Route Service Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONGATEWAYAVAILABLEWAFRULESETS,
      label: 'Network Application Gateway Available Waf Rule Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONGATEWAYAVAILABLESSLOPTIONS,
      label: 'Network Application Gateway Available Ssl Options',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONGATEWAYAVAILABLESERVERVARIABLES,
      label: 'Network Application Gateway Available Server Variables',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONGATEWAYAVAILABLEREQUESTHEADERS,
      label: 'Network Application Gateway Available Request Headers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONGATEWAYAVAILABLERESPONSEHEADERS,
      label: 'Network Application Gateway Available Response Headers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_ROUTEFILTERS,
      label: 'Network Route Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_BGPSERVICECOMMUNITIES,
      label: 'Network Bgp Service Communities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VPNSITES,
      label: 'Network Vpn Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VPNSERVERCONFIGURATIONS,
      label: 'Network Vpn Server Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALHUBS,
      label: 'Network Virtual Hubs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VPNGATEWAYS,
      label: 'Network Vpn Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_P2SVPNGATEWAYS,
      label: 'Network P2s Vpn Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_EXPRESSROUTEGATEWAYS,
      label: 'Network Express Route Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_EXPRESSROUTEPORTSLOCATIONS,
      label: 'Network Express Route Ports Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_EXPRESSROUTEPORTS,
      label: 'Network Express Route Ports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_SECURITYPARTNERPROVIDERS,
      label: 'Network Security Partner Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_AZUREFIREWALLS,
      label: 'Network Azure Firewalls',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_AZUREFIREWALLFQDNTAGS,
      label: 'Network Azure Firewall Fqdn Tags',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONGATEWAYWEBAPPLICATIONFIREWALLPOLICIES,
      label: 'Network Application Gateway Web Application Firewall Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_APPLICATIONGATEWAYWAFDYNAMICMANIFESTS,
      label: 'Network Locations  Application Gateway Waf Dynamic Manifests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALWANS,
      label: 'Network Virtual Wans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_BASTIONHOSTS,
      label: 'Network Bastion Hosts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_QUERYEXPRESSROUTEPORTSBANDWIDTH,
      label: 'Network Query Express Route Ports Bandwidth',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_TRAFFICMANAGERPROFILES,
      label: 'Network Trafficmanagerprofiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_TRAFFICMANAGERPROFILES_HEATMAPS,
      label: 'Network Trafficmanagerprofiles Heat Maps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_TRAFFICMANAGERPROFILES_AZUREENDPOINTS,
      label: 'Network Trafficmanagerprofiles Azureendpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_TRAFFICMANAGERPROFILES_EXTERNALENDPOINTS,
      label: 'Network Trafficmanagerprofiles Externalendpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_TRAFFICMANAGERPROFILES_NESTEDENDPOINTS,
      label: 'Network Trafficmanagerprofiles Nestedendpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_CHECKTRAFFICMANAGERNAMEAVAILABILITY,
      label: 'Network Check Traffic Manager Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_CHECKTRAFFICMANAGERNAMEAVAILABILITYV2,
      label: 'Network Check Traffic Manager Name Availability V2',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_TRAFFICMANAGERUSERMETRICSKEYS,
      label: 'Network Traffic Manager User Metrics Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_TRAFFICMANAGERGEOGRAPHICHIERARCHIES,
      label: 'Network Traffic Manager Geographic Hierarchies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_EXPRESSROUTEPROVIDERPORTS,
      label: 'Network Express Route Provider Ports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_HYBRIDEDGEZONE,
      label: 'Network Locations Hybrid Edge Zone',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_FIREWALLPOLICIES,
      label: 'Network Firewall Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_IPGROUPS,
      label: 'Network Ip Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_AZUREWEBCATEGORIES,
      label: 'Network Azure Web Categories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_NFVOPERATIONS,
      label: 'Network Locations Nfv Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_NFVOPERATIONRESULTS,
      label: 'Network Locations Nfv Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALROUTERS,
      label: 'Network Virtual Routers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKVIRTUALAPPLIANCES,
      label: 'Network Network Virtual Appliances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKVIRTUALAPPLIANCESKUS,
      label: 'Network Network Virtual Appliance Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_FRONTDOOROPERATIONRESULTS,
      label: 'Network Frontdoor Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_CHECKFRONTDOORNAMEAVAILABILITY,
      label: 'Network Check Frontdoor Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_FRONTDOORS,
      label: 'Network Frontdoors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_FRONTDOORS_FRONTENDENDPOINTS,
      label: 'Network Frontdoors Frontend Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_FRONTDOORS_FRONTENDENDPOINTS_CUSTOMHTTPSCONFIGURATION,
      label: 'Network Frontdoors Frontend Endpoints Custom Https Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_FRONTDOORWEBAPPLICATIONFIREWALLPOLICIES,
      label: 'Network Frontdoor Web Application Firewall Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_FRONTDOORWEBAPPLICATIONFIREWALLMANAGEDRULESETS,
      label: 'Network Frontdoor Web Application Firewall Managed Rule Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKEXPERIMENTPROFILES,
      label: 'Network Network Experiment Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKMANAGERS,
      label: 'Network Network Managers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKMANAGERCONNECTIONS,
      label: 'Network Network Manager Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKSECURITYPERIMETERS,
      label: 'Network Network Security Perimeters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_PERIMETERASSOCIABLERESOURCETYPES,
      label: 'Network Locations Perimeter Associable Resource Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_QUERYNETWORKSECURITYPERIMETER,
      label: 'Network Locations Query Network Security Perimeter',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKS_LISTNETWORKMANAGEREFFECTIVECONNECTIVITYCONFIGURATIONS,
      label:
        'Network Virtual Networks List Network Manager Effective Connectivity Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKS_LISTNETWORKMANAGEREFFECTIVESECURITYADMINRULES,
      label:
        'Network Virtual Networks List Network Manager Effective Security Admin Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKGROUPMEMBERSHIPS,
      label: 'Network Network Group Memberships',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_COMMITINTERNALAZURENETWORKMANAGERCONFIGURATION,
      label:
        'Network Locations Commit Internal Azure Network Manager Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_INTERNALAZUREVIRTUALNETWORKMANAGEROPERATION,
      label:
        'Network Locations Internal Azure Virtual Network Manager Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES,
      label: 'Network Private Dns Zones',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_VIRTUALNETWORKLINKS,
      label: 'Network Private Dns Zones Virtual Network Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSOPERATIONRESULTS,
      label: 'Network Private Dns Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSOPERATIONSTATUSES,
      label: 'Network Private Dns Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONESINTERNAL,
      label: 'Network Private Dns Zones Internal',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_A,
      label: 'Network Private Dns Zones  A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_AAAA,
      label: 'Network Private Dns Zones  A A A A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_CNAME,
      label: 'Network Private Dns Zones  C N A M E',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_PTR,
      label: 'Network Private Dns Zones  P T R',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_MX,
      label: 'Network Private Dns Zones  M X',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_TXT,
      label: 'Network Private Dns Zones  T X T',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_SRV,
      label: 'Network Private Dns Zones  S R V',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_SOA,
      label: 'Network Private Dns Zones  S O A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEDNSZONES_ALL,
      label: 'Network Private Dns Zones All',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKS_PRIVATEDNSZONELINKS,
      label: 'Network Virtual Networks Private Dns Zone Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSRESOLVERS,
      label: 'Network Dns Resolvers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSRESOLVERS_INBOUNDENDPOINTS,
      label: 'Network Dns Resolvers Inbound Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSRESOLVERS_OUTBOUNDENDPOINTS,
      label: 'Network Dns Resolvers Outbound Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSFORWARDINGRULESETS,
      label: 'Network Dns Forwarding Rulesets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSFORWARDINGRULESETS_FORWARDINGRULES,
      label: 'Network Dns Forwarding Rulesets Forwarding Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSFORWARDINGRULESETS_VIRTUALNETWORKLINKS,
      label: 'Network Dns Forwarding Rulesets Virtual Network Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKS_LISTDNSRESOLVERS,
      label: 'Network Virtual Networks List Dns Resolvers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKS_LISTDNSFORWARDINGRULESETS,
      label: 'Network Virtual Networks List Dns Forwarding Rulesets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_DNSRESOLVEROPERATIONRESULTS,
      label: 'Network Locations Dns Resolver Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_DNSRESOLVEROPERATIONSTATUSES,
      label: 'Network Locations Dns Resolver Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_DNSRESOLVERPOLICYOPERATIONRESULTS,
      label: 'Network Locations Dns Resolver Policy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_DNSRESOLVERPOLICYOPERATIONSTATUSES,
      label: 'Network Locations Dns Resolver Policy Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES,
      label: 'Network Dnszones',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSOPERATIONRESULTS,
      label: 'Network Dns Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSOPERATIONSTATUSES,
      label: 'Network Dns Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_GETDNSRESOURCEREFERENCE,
      label: 'Network Get Dns Resource Reference',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_INTERNALNOTIFY,
      label: 'Network Internal Notify',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_A,
      label: 'Network Dnszones  A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_AAAA,
      label: 'Network Dnszones  A A A A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_CNAME,
      label: 'Network Dnszones  C N A M E',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_PTR,
      label: 'Network Dnszones  P T R',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_MX,
      label: 'Network Dnszones  M X',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_TXT,
      label: 'Network Dnszones  T X T',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_SRV,
      label: 'Network Dnszones  S R V',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_SOA,
      label: 'Network Dnszones  S O A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_NS,
      label: 'Network Dnszones  N S',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_CAA,
      label: 'Network Dnszones  C A A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_DS,
      label: 'Network Dnszones  D S',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_TLSA,
      label: 'Network Dnszones  T L S A',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_NAPTR,
      label: 'Network Dnszones  N A P T R',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_RECORDSETS,
      label: 'Network Dnszones Recordsets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_ALL,
      label: 'Network Dnszones All',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DNSZONES_DNSSECCONFIGS,
      label: 'Network Dnszones Dnssec Configs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKS,
      label: 'Network Virtual Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKS_TAGGEDTRAFFICCONSUMERS,
      label: 'Network Virtual Networks Tagged Traffic Consumers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NATGATEWAYS,
      label: 'Network Nat Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PUBLICIPADDRESSES,
      label: 'Network Public I P Addresses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_INTERNALPUBLICIPADDRESSES,
      label: 'Network Internal Public Ip Addresses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_CUSTOMIPPREFIXES,
      label: 'Network Custom Ip Prefixes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKINTERFACES,
      label: 'Network Network Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DSCPCONFIGURATIONS,
      label: 'Network Dscp Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEENDPOINTS,
      label: 'Network Private Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEENDPOINTS_PRIVATELINKSERVICEPROXIES,
      label: 'Network Private Endpoints Private Link Service Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATEENDPOINTREDIRECTMAPS,
      label: 'Network Private Endpoint Redirect Maps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOADBALANCERS,
      label: 'Network Load Balancers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKSECURITYGROUPS,
      label: 'Network Network Security Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_APPLICATIONSECURITYGROUPS,
      label: 'Network Application Security Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_SERVICEENDPOINTPOLICIES,
      label: 'Network Service Endpoint Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKINTENTPOLICIES,
      label: 'Network Network Intent Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_ROUTETABLES,
      label: 'Network Route Tables',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PUBLICIPPREFIXES,
      label: 'Network Public I P Prefixes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKWATCHERS,
      label: 'Network Network Watchers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKWATCHERS_CONNECTIONMONITORS,
      label: 'Network Network Watchers Connection Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKWATCHERS_FLOWLOGS,
      label: 'Network Network Watchers Flow Logs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKWATCHERS_PINGMESHES,
      label: 'Network Network Watchers Ping Meshes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS,
      label: 'Network Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_OPERATIONS,
      label: 'Network Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_OPERATIONRESULTS,
      label: 'Network Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_CHECKDNSNAMEAVAILABILITY,
      label: 'Network Locations  Check Dns Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_SETLOADBALANCERFRONTENDPUBLICIPADDRESSES,
      label: 'Network Locations Set Load Balancer Frontend Public Ip Addresses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_CLOUDSERVICESLOTS,
      label: 'Network Cloud Service Slots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_USAGES,
      label: 'Network Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_VIRTUALNETWORKAVAILABLEENDPOINTSERVICES,
      label: 'Network Locations Virtual Network Available Endpoint Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_AVAILABLEDELEGATIONS,
      label: 'Network Locations Available Delegations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_SERVICETAGS,
      label: 'Network Locations Service Tags',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_AVAILABLEPRIVATEENDPOINTTYPES,
      label: 'Network Locations Available Private Endpoint Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_AVAILABLESERVICEALIASES,
      label: 'Network Locations Available Service Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_CHECKPRIVATELINKSERVICEVISIBILITY,
      label: 'Network Locations Check Private Link Service Visibility',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_AUTOAPPROVEDPRIVATELINKSERVICES,
      label: 'Network Locations Auto Approved Private Link Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_BATCHVALIDATEPRIVATEENDPOINTSFORRESOURCEMOVE,
      label:
        'Network Locations Batch Validate Private Endpoints For Resource Move',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_BATCHNOTIFYPRIVATEENDPOINTSFORRESOURCEMOVE,
      label:
        'Network Locations Batch Notify Private Endpoints For Resource Move',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_SUPPORTEDVIRTUALMACHINESIZES,
      label: 'Network Locations Supported Virtual Machine Sizes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_SETAZURENETWORKMANAGERCONFIGURATION,
      label: 'Network Locations Set Azure Network Manager Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_PUBLISHRESOURCES,
      label: 'Network Locations Publish Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_GETAZURENETWORKMANAGERCONFIGURATION,
      label: 'Network Locations Get Azure Network Manager Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_CHECKACCELERATEDNETWORKINGSUPPORT,
      label: 'Network Locations Check Accelerated Networking Support',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_VALIDATERESOURCEOWNERSHIP,
      label: 'Network Locations Validate Resource Ownership',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_SETRESOURCEOWNERSHIP,
      label: 'Network Locations Set Resource Ownership',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_EFFECTIVERESOURCEOWNERSHIP,
      label: 'Network Locations Effective Resource Ownership',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_OPERATIONS,
      label: 'Network Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_VIRTUALNETWORKTAPS,
      label: 'Network Virtual Network Taps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_PRIVATELINKSERVICES,
      label: 'Network Private Link Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_PRIVATELINKSERVICES,
      label: 'Network Locations Private Link Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_DDOSPROTECTIONPLANS,
      label: 'Network Ddos Protection Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_NETWORKPROFILES,
      label: 'Network Network Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_BAREMETALTENANTS,
      label: 'Network Locations Bare Metal Tenants',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_IPALLOCATIONS,
      label: 'Network Ip Allocations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_SERVICETAGDETAILS,
      label: 'Network Locations Service Tag Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_DATATASKS,
      label: 'Network Locations Data Tasks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_STARTPACKETTAGGING,
      label: 'Network Locations Start Packet Tagging',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_DELETEPACKETTAGGING,
      label: 'Network Locations Delete Packet Tagging',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_GETPACKETTAGGING,
      label: 'Network Locations Get Packet Tagging',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_RNMEFFECTIVEROUTETABLE,
      label: 'Network Locations Rnm Effective Route Table',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORK_LOCATIONS_RNMEFFECTIVENETWORKSECURITYGROUPS,
      label: 'Network Locations Rnm Effective Network Security Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES,
      label: 'OperationalInsights Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_QUERYPACKS,
      label: 'OperationalInsights Querypacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_LOCATIONS,
      label: 'OperationalInsights Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_LOCATIONS_OPERATIONSTATUSES,
      label: 'OperationalInsights Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_SCOPEDPRIVATELINKPROXIES,
      label: 'OperationalInsights Workspaces Scoped Private Link Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_API,
      label: 'OperationalInsights Workspaces Api',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_QUERY,
      label: 'OperationalInsights Workspaces Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_METADATA,
      label: 'OperationalInsights Workspaces Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_PURGE,
      label: 'OperationalInsights Workspaces Purge',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_OPERATIONS,
      label: 'OperationalInsights Workspaces Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_DATASOURCES,
      label: 'OperationalInsights Workspaces Data Sources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_LINKEDSTORAGEACCOUNTS,
      label: 'OperationalInsights Workspaces Linked Storage Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_TABLES,
      label: 'OperationalInsights Workspaces Tables',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_STORAGEINSIGHTCONFIGS,
      label: 'OperationalInsights Workspaces Storage Insight Configs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_STORAGEINSIGHTCONFIGS,
      label: 'OperationalInsights Storage Insight Configs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_LINKEDSERVICES,
      label: 'OperationalInsights Workspaces Linked Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_LINKTARGETS,
      label: 'OperationalInsights Link Targets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_DELETEDWORKSPACES,
      label: 'OperationalInsights Deleted Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_OPERATIONS,
      label: 'OperationalInsights Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_CLUSTERS,
      label: 'OperationalInsights Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_WORKSPACES_DATAEXPORTS,
      label: 'OperationalInsights Workspaces Data Exports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONALINSIGHTS_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'OperationalInsights Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_ALERTS,
      label: 'AlertsManagement Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_ALERTSSUMMARY,
      label: 'AlertsManagement Alerts Summary',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_SMARTGROUPS,
      label: 'AlertsManagement Smart Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_SMARTDETECTORALERTRULES,
      label: 'AlertsManagement Smart Detector Alert Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_MIGRATEFROMSMARTDETECTION,
      label: 'AlertsManagement Migrate From Smart Detection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_ACTIONRULES,
      label: 'AlertsManagement Action Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_ALERTSMETADATA,
      label: 'AlertsManagement Alerts Meta Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_PROMETHEUSRULEGROUPS,
      label: 'AlertsManagement Prometheus Rule Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_OPERATIONS,
      label: 'AlertsManagement Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_ALERTRULERECOMMENDATIONS,
      label: 'AlertsManagement Alert Rule Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_TENANTACTIVITYLOGALERTS,
      label: 'AlertsManagement Tenant Activity Log Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ALERTSMANAGEMENT_INVESTIGATIONS,
      label: 'AlertsManagement Investigations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_MANAGEDCLUSTERS_EVENTGRIDFILTERS,
      label: 'ContainerService  Managed Clusters Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_CONTAINERSERVICES,
      label: 'ContainerService Container Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_FLEETMEMBERSHIPS,
      label: 'ContainerService Fleet Memberships',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_FLEETS,
      label: 'ContainerService Fleets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_FLEETS_MEMBERS,
      label: 'ContainerService Fleets Members',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_FLEETS_UPDATERUNS,
      label: 'ContainerService Fleets Update Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_FLEETS_UPDATESTRATEGIES,
      label: 'ContainerService Fleets Update Strategies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS,
      label: 'ContainerService Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'ContainerService Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_OPERATIONRESULTS,
      label: 'ContainerService Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_OPERATIONS,
      label: 'ContainerService Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_ORCHESTRATORS,
      label: 'ContainerService Locations Orchestrators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_KUBERNETESVERSIONS,
      label: 'ContainerService Locations Kubernetes Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_USAGES,
      label: 'ContainerService Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_OSOPTIONS,
      label: 'ContainerService Locations Os Options',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_GUARDRAILSVERSIONS,
      label: 'ContainerService Locations Guardrails Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_LOCATIONS_TRUSTEDACCESSROLES,
      label: 'ContainerService Locations Trusted Access Roles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_MANAGEDCLUSTERS,
      label: 'ContainerService Managed Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_MANAGEDCLUSTERSNAPSHOTS,
      label: 'ContainerService Managedclustersnapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_OPERATIONS,
      label: 'ContainerService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSERVICE_SNAPSHOTS,
      label: 'ContainerService Snapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_OPERATIONS,
      label: 'Security Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYSTATUSES,
      label: 'Security Security Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_TASKS,
      label: 'Security Tasks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURESCORES,
      label: 'Security Secure Scores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURESCORES_SECURESCORECONTROLS,
      label: 'Security Secure Scores Secure Score Controls',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURESCORECONTROLS,
      label: 'Security Secure Score Controls',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURESCORECONTROLDEFINITIONS,
      label: 'Security Secure Score Control Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_CONNECTORS,
      label: 'Security Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_REGULATORYCOMPLIANCESTANDARDS,
      label: 'Security Regulatory Compliance Standards',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_REGULATORYCOMPLIANCESTANDARDS_REGULATORYCOMPLIANCECONTROLS,
      label:
        'Security Regulatory Compliance Standards Regulatory Compliance Controls',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_REGULATORYCOMPLIANCESTANDARDS_REGULATORYCOMPLIANCECONTROLS_REGULATORYCOMPLIANCEASSESSMENTS,
      label:
        'Security Regulatory Compliance Standards Regulatory Compliance Controls Regulatory Compliance Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ALERTS,
      label: 'Security Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ALERTSSUPPRESSIONRULES,
      label: 'Security Alerts Suppression Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_AUTODISMISSALERTSRULES,
      label: 'Security Auto Dismiss Alerts Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_DATACOLLECTIONAGENTS,
      label: 'Security Data Collection Agents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_PRICINGS,
      label: 'Security Pricings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_PRICINGS_SECURITYOPERATORS,
      label: 'Security Pricings Security Operators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_AUTOPROVISIONINGSETTINGS,
      label: 'Security  Auto Provisioning Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_MDEONBOARDINGS,
      label: 'Security  Mde Onboardings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_VMSCANNERS,
      label: 'Security Vm Scanners',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_COMPLIANCES,
      label: 'Security  Compliances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYCONTACTS,
      label: 'Security Security Contacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_WORKSPACESETTINGS,
      label: 'Security Workspace Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_COMPLIANCERESULTS,
      label: 'Security Compliance Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_POLICIES,
      label: 'Security Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ASSESSMENTS,
      label: 'Security Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_GOVERNANCERULES,
      label: 'Security Governance Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ASSESSMENTS_GOVERNANCEASSIGNMENTS,
      label: 'Security Assessments Governance Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ASSESSMENTMETADATA,
      label: 'Security Assessment Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SUBASSESSMENTS,
      label: 'Security Sub Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYSOLUTIONS,
      label: 'Security Security Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_SECURITYSOLUTIONS,
      label: 'Security Locations Security Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_DISCOVEREDSECURITYSOLUTIONS,
      label: 'Security Discovered Security Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_DISCOVEREDSECURITYSOLUTIONS,
      label: 'Security Locations Discovered Security Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ALLOWEDCONNECTIONS,
      label: 'Security Allowed Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_ALLOWEDCONNECTIONS,
      label: 'Security Locations Allowed Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_TOPOLOGIES,
      label: 'Security Topologies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_TOPOLOGIES,
      label: 'Security Locations Topologies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYSOLUTIONSREFERENCEDATA,
      label: 'Security Security Solutions Reference Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_SECURITYSOLUTIONSREFERENCEDATA,
      label: 'Security Locations Security Solutions Reference Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_JITPOLICIES,
      label: 'Security Jit Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_JITNETWORKACCESSPOLICIES,
      label: 'Security Jit Network Access Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_JITNETWORKACCESSPOLICIES,
      label: 'Security Locations Jit Network Access Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS,
      label: 'Security Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYSTATUSESSUMMARIES,
      label: 'Security Security Statuses Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_APPLICATIONWHITELISTINGS,
      label: 'Security Application Whitelistings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_APPLICATIONWHITELISTINGS,
      label: 'Security Locations Application Whitelistings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_ALERTS,
      label: 'Security Locations Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_TASKS,
      label: 'Security Locations Tasks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_EXTERNALSECURITYSOLUTIONS,
      label: 'Security External Security Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_LOCATIONS_EXTERNALSECURITYSOLUTIONS,
      label: 'Security Locations External Security Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_INFORMATIONPROTECTIONPOLICIES,
      label: 'Security  Information Protection Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ADVANCEDTHREATPROTECTIONSETTINGS,
      label: 'Security Advanced Threat Protection Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SQLVULNERABILITYASSESSMENTS,
      label: 'Security Sql Vulnerability Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_DEVICESECURITYGROUPS,
      label: 'Security Device Security Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS,
      label: 'Security Iot Security Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS_ANALYTICSMODELS,
      label: 'Security Iot Security Solutions Analytics Models',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS_IOTALERTTYPES,
      label: 'Security Iot Security Solutions Iot Alert Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS_IOTALERTS,
      label: 'Security Iot Security Solutions Iot Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS_IOTRECOMMENDATIONTYPES,
      label: 'Security Iot Security Solutions Iot Recommendation Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS_IOTRECOMMENDATIONS,
      label: 'Security Iot Security Solutions Iot Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS_ANALYTICSMODELS_AGGREGATEDALERTS,
      label:
        'Security Iot Security Solutions Analytics Models Aggregated Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_IOTSECURITYSOLUTIONS_ANALYTICSMODELS_AGGREGATEDRECOMMENDATIONS,
      label:
        'Security Iot Security Solutions Analytics Models Aggregated Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SETTINGS,
      label: 'Security Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SERVERVULNERABILITYASSESSMENTS,
      label: 'Security Server Vulnerability Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SERVERVULNERABILITYASSESSMENTSSETTINGS,
      label: 'Security Server Vulnerability Assessments Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ADAPTIVENETWORKHARDENINGS,
      label: 'Security Adaptive Network Hardenings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_AUTOMATIONS,
      label: 'Security Automations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_DEFENDERFORSTORAGESETTINGS,
      label: 'Security Defender For Storage Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_DATASCANNERS,
      label: 'Security Data Scanners',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYCONNECTORS,
      label: 'Security Security Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYCONNECTORS_DEVOPS,
      label: 'Security Security Connectors Devops',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_CUSTOMRECOMMENDATIONS,
      label: 'Security Custom Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_CUSTOMASSESSMENTAUTOMATIONS,
      label: 'Security Custom Assessment Automations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_CUSTOMENTITYSTOREASSIGNMENTS,
      label: 'Security Custom Entity Store Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SECURITYSTANDARDS,
      label: 'Security Security Standards',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_STANDARDS,
      label: 'Security Standards',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_STANDARDASSIGNMENTS,
      label: 'Security Standard Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_ASSIGNMENTS,
      label: 'Security Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_SENSITIVITYSETTINGS,
      label: 'Security Sensitivity Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_QUERY,
      label: 'Security Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_APPLICATIONS,
      label: 'Security Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_APICOLLECTIONS,
      label: 'Security Api Collections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_HEALTHREPORTS,
      label: 'Security Health Reports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_AGGREGATIONS,
      label: 'Security Aggregations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITY_INTEGRATIONS,
      label: 'Security Integrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_SUPPRESSIONS,
      label: 'Advisor Suppressions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_CONFIGURATIONS,
      label: 'Advisor Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_METADATA,
      label: 'Advisor Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_RECOMMENDATIONS,
      label: 'Advisor Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_GENERATERECOMMENDATIONS,
      label: 'Advisor Generate Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_OPERATIONS,
      label: 'Advisor Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_ADVISORSCORE,
      label: 'Advisor Advisor Score',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADVISOR_PREDICT,
      label: 'Advisor Predict',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACENOTIFICATIONS_REVIEWSNOTIFICATIONS,
      label: 'MarketplaceNotifications Reviewsnotifications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACENOTIFICATIONS_OPERATIONS,
      label: 'MarketplaceNotifications Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIAGNOSTICS_OPERATIONS,
      label: 'Diagnostics Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIAGNOSTICS_OPERATIONRESULTS,
      label: 'Diagnostics Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIAGNOSTICS_AZUREKB,
      label: 'Diagnostics Azure K B',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIAGNOSTICS_INSIGHTS,
      label: 'Diagnostics Insights',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIAGNOSTICS_CHECKNAMEAVAILABILITY,
      label: 'Diagnostics Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIAGNOSTICS_SOLUTIONS,
      label: 'Diagnostics Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIAGNOSTICS_APOLLO,
      label: 'Diagnostics Apollo',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONSMANAGEMENT_SOLUTIONS,
      label: 'OperationsManagement Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONSMANAGEMENT_MANAGEMENTASSOCIATIONS,
      label: 'OperationsManagement Managementassociations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONSMANAGEMENT_VIEWS,
      label: 'OperationsManagement Views',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATIONSMANAGEMENT_OPERATIONS,
      label: 'OperationsManagement Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHANGEANALYSIS_OPERATIONS,
      label: 'ChangeAnalysis Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHANGEANALYSIS_RESOURCECHANGES,
      label: 'ChangeAnalysis Resource Changes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHANGEANALYSIS_CHANGES,
      label: 'ChangeAnalysis Changes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHANGEANALYSIS_CHANGESNAPSHOTS,
      label: 'ChangeAnalysis Change Snapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHANGEANALYSIS_COMPUTECHANGES,
      label: 'ChangeAnalysis Compute Changes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_GUESTCONFIGURATION_GUESTCONFIGURATIONASSIGNMENTS,
      label: 'GuestConfiguration Guest Configuration Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_GUESTCONFIGURATION_OPERATIONS,
      label: 'GuestConfiguration Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_POLICYEVENTS,
      label: 'PolicyInsights Policy Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_POLICYSTATES,
      label: 'PolicyInsights Policy States',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_COMPONENTPOLICYSTATES,
      label: 'PolicyInsights Component Policy States',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_OPERATIONS,
      label: 'PolicyInsights Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_ASYNCOPERATIONRESULTS,
      label: 'PolicyInsights Async Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_REMEDIATIONS,
      label: 'PolicyInsights Remediations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_ATTESTATIONS,
      label: 'PolicyInsights Attestations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_EVENTGRIDFILTERS,
      label: 'PolicyInsights Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_CHECKPOLICYRESTRICTIONS,
      label: 'PolicyInsights Check Policy Restrictions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_POLICYTRACKEDRESOURCES,
      label: 'PolicyInsights Policy Tracked Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POLICYINSIGHTS_POLICYMETADATA,
      label: 'PolicyInsights Policy Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ASTRONOMER_ASTRO_LOCATIONS,
      label: 'Astronomer Astro Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ASTRONOMER_ASTRO_OPERATIONS,
      label: 'Astronomer Astro Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ASTRONOMER_ASTRO_ORGANIZATIONS,
      label: 'Astronomer Astro Organizations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ASTRONOMER_ASTRO_LOCATIONS_OPERATIONSTATUSES,
      label: 'Astronomer Astro Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_OPERATIONS,
      label: 'Dynatrace Observability Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_REGISTEREDSUBSCRIPTIONS,
      label: 'Dynatrace Observability Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_LOCATIONS,
      label: 'Dynatrace Observability Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_LOCATIONS_OPERATIONSTATUSES,
      label: 'Dynatrace Observability Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_MONITORS,
      label: 'Dynatrace Observability Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_MONITORS_TAGRULES,
      label: 'Dynatrace Observability Monitors Tag Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_MONITORS_SINGLESIGNONCONFIGURATIONS,
      label: 'Dynatrace Observability Monitors Single Sign On Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_CHECKNAMEAVAILABILITY,
      label: 'Dynatrace Observability Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.DYNATRACE_OBSERVABILITY_GETMARKETPLACESAASRESOURCEDETAILS,
      label: 'Dynatrace Observability Get Marketplace Saa S Resource Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GITHUB_NETWORK_OPERATIONS,
      label: 'GitHub Network  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GITHUB_NETWORK_NETWORKSETTINGS,
      label: 'GitHub Network Network Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.GITHUB_NETWORK_REGISTEREDSUBSCRIPTIONS,
      label: 'GitHub Network Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AAD_DOMAINSERVICES,
      label: 'AAD  Domain Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AAD_DOMAINSERVICES_OUCONTAINER,
      label: 'AAD  Domain Services Oucontainer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AAD_LOCATIONS,
      label: 'AAD Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AAD_LOCATIONS_OPERATIONRESULTS,
      label: 'AAD Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AAD_OPERATIONS,
      label: 'AAD Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADCUSTOMSECURITYATTRIBUTESDIAGNOSTICSETTINGS_OPERATIONS,
      label: 'AadCustomSecurityAttributesDiagnosticSettings Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADCUSTOMSECURITYATTRIBUTESDIAGNOSTICSETTINGS_DIAGNOSTICSETTINGS,
      label:
        'AadCustomSecurityAttributesDiagnosticSettings Diagnostic Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADCUSTOMSECURITYATTRIBUTESDIAGNOSTICSETTINGS_DIAGNOSTICSETTINGSCATEGORIES,
      label:
        'AadCustomSecurityAttributesDiagnosticSettings Diagnostic Settings Categories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADIAM_AZUREADMETRICS,
      label: 'aadiam Azure A D Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADIAM_PRIVATELINKFORAZUREAD,
      label: 'aadiam Private Link For Azure A D',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADIAM_TENANTS,
      label: 'aadiam Tenants',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADIAM_OPERATIONS,
      label: 'aadiam Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADIAM_DIAGNOSTICSETTINGS,
      label: 'aadiam Diagnostic Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AADIAM_DIAGNOSTICSETTINGSCATEGORIES,
      label: 'aadiam Diagnostic Settings Categories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADDONS_SUPPORTPROVIDERS,
      label: 'Addons Support Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADDONS_OPERATIONS,
      label: 'Addons Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADDONS_OPERATIONRESULTS,
      label: 'Addons Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_SERVICES,
      label: 'ADHybridHealthService Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_ADDSSERVICES,
      label: 'ADHybridHealthService Addsservices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_CONFIGURATION,
      label: 'ADHybridHealthService Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_OPERATIONS,
      label: 'ADHybridHealthService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_AGENTS,
      label: 'ADHybridHealthService Agents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_AADSUPPORTCASES,
      label: 'ADHybridHealthService Aadsupportcases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_REPORTS,
      label: 'ADHybridHealthService Reports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_SERVICEHEALTHMETRICS,
      label: 'ADHybridHealthService Servicehealthmetrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_LOGS,
      label: 'ADHybridHealthService Logs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ADHYBRIDHEALTHSERVICE_ANONYMOUSAPIUSERS,
      label: 'ADHybridHealthService Anonymousapiusers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AGFOODPLATFORM_OPERATIONS,
      label: 'AgFoodPlatform Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AGFOODPLATFORM_FARMBEATSEXTENSIONDEFINITIONS,
      label: 'AgFoodPlatform Farm Beats Extension Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AGFOODPLATFORM_FARMBEATSSOLUTIONDEFINITIONS,
      label: 'AgFoodPlatform Farm Beats Solution Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AGFOODPLATFORM_CHECKNAMEAVAILABILITY,
      label: 'AgFoodPlatform Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AGFOODPLATFORM_LOCATIONS,
      label: 'AgFoodPlatform Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AKSHYBRID_LOCATIONS,
      label: 'AksHybrid Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANALYSISSERVICES_SERVERS,
      label: 'AnalysisServices Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANALYSISSERVICES_LOCATIONS,
      label: 'AnalysisServices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANALYSISSERVICES_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'AnalysisServices Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANALYSISSERVICES_LOCATIONS_OPERATIONRESULTS,
      label: 'AnalysisServices Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANALYSISSERVICES_LOCATIONS_OPERATIONSTATUSES,
      label: 'AnalysisServices Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANALYSISSERVICES_OPERATIONS,
      label: 'AnalysisServices Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANYBUILD_LOCATIONS,
      label: 'AnyBuild  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANYBUILD_LOCATIONS_OPERATIONSTATUSES,
      label: 'AnyBuild  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANYBUILD_CLUSTERS,
      label: 'AnyBuild Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ANYBUILD_OPERATIONS,
      label: 'AnyBuild  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APICENTER_SERVICES,
      label: 'ApiCenter Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APICENTER_OPERATIONS,
      label: 'ApiCenter Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_SERVICE,
      label: 'ApiManagement Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_DELETEDSERVICES,
      label: 'ApiManagement Deleted Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_LOCATIONS,
      label: 'ApiManagement Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_LOCATIONS_DELETEDSERVICES,
      label: 'ApiManagement Locations Deleted Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_VALIDATESERVICENAME,
      label: 'ApiManagement Validate Service Name',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_CHECKSERVICENAMEAVAILABILITY,
      label: 'ApiManagement Check Service Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_CHECKNAMEAVAILABILITY,
      label: 'ApiManagement Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_REPORTFEEDBACK,
      label: 'ApiManagement Report Feedback',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_CHECKFEEDBACKREQUIRED,
      label: 'ApiManagement Check Feedback Required',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_OPERATIONS,
      label: 'ApiManagement Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_GETDOMAINOWNERSHIPIDENTIFIER,
      label: 'ApiManagement Get Domain Ownership Identifier',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APIMANAGEMENT_SERVICE_EVENTGRIDFILTERS,
      label: 'ApiManagement Service Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APISECURITY_LOCATIONS,
      label: 'ApiSecurity  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APISECURITY_LOCATIONS_OPERATIONSTATUSES,
      label: 'ApiSecurity  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APISECURITY_OPERATIONS,
      label: 'ApiSecurity  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APISECURITY_APICOLLECTIONS,
      label: 'ApiSecurity Api Collections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APISECURITY_APICOLLECTIONS_APICOLLECTIONDETAILS,
      label: 'ApiSecurity Api Collections Api Collection Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APISECURITY_APICOLLECTIONSMETA,
      label: 'ApiSecurity Api Collections Meta',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APISECURITY_APICOLLECTIONSMETA_APICOLLECTIONMETADETAILS,
      label: 'ApiSecurity Api Collections Meta Api Collection Meta Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_MANAGEDENVIRONMENTS,
      label: 'App Managed Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_MANAGEDENVIRONMENTS_CERTIFICATES,
      label: 'App Managed Environments Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_MANAGEDENVIRONMENTS_MANAGEDCERTIFICATES,
      label: 'App Managed Environments Managed Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_CONTAINERAPPS,
      label: 'App Container Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_JOBS,
      label: 'App Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS,
      label: 'App Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_MANAGEDENVIRONMENTOPERATIONRESULTS,
      label: 'App Locations Managed Environment Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_MANAGEDENVIRONMENTOPERATIONSTATUSES,
      label: 'App Locations Managed Environment Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_CONTAINERAPPOPERATIONRESULTS,
      label: 'App Locations Containerapp Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_CONTAINERAPPOPERATIONSTATUSES,
      label: 'App Locations Containerapp Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_CONTAINERAPPSJOBOPERATIONRESULTS,
      label: 'App Locations Containerappsjob Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_CONTAINERAPPSJOBOPERATIONSTATUSES,
      label: 'App Locations Containerappsjob Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_SOURCECONTROLOPERATIONRESULTS,
      label: 'App Locations Source Control Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_SOURCECONTROLOPERATIONSTATUSES,
      label: 'App Locations Source Control Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_USAGES,
      label: 'App Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_OPERATIONS,
      label: 'App Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_CONNECTEDENVIRONMENTS,
      label: 'App Connected Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_CONNECTEDENVIRONMENTS_CERTIFICATES,
      label: 'App Connected Environments Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_CONNECTEDENVIRONMENTOPERATIONRESULTS,
      label: 'App Locations Connected Environment Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_CONNECTEDENVIRONMENTOPERATIONSTATUSES,
      label: 'App Locations Connected Environment Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_MANAGEDCERTIFICATEOPERATIONSTATUSES,
      label: 'App Locations Managed Certificate Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_BILLINGMETERS,
      label: 'App Locations Billing Meters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_AVAILABLEMANAGEDENVIRONMENTSWORKLOADPROFILETYPES,
      label:
        'App Locations Available Managed Environments Workload Profile Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_GETCUSTOMDOMAINVERIFICATIONID,
      label: 'App Get Custom Domain Verification Id',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_BUILDERS,
      label: 'App Builders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_BUILDERS_BUILDS,
      label: 'App Builders Builds',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_OPERATIONRESULTS,
      label: 'App Locations  Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APP_LOCATIONS_OPERATIONSTATUSES,
      label: 'App Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPASSESSMENT_LOCATIONS,
      label: 'AppAssessment  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPASSESSMENT_OPERATIONS,
      label: 'AppAssessment Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPASSESSMENT_LOCATIONS_OPERATIONSTATUSES,
      label: 'AppAssessment  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPASSESSMENT_LOCATIONS_OSVERSIONS,
      label: 'AppAssessment  Locations Os Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_OPERATIONS,
      label: 'AppComplianceAutomation Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_LOCATIONS,
      label: 'AppComplianceAutomation Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_LOCATIONS_OPERATIONSTATUSES,
      label: 'AppComplianceAutomation Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_REPORTS,
      label: 'AppComplianceAutomation Reports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_REPORTS_SNAPSHOTS,
      label: 'AppComplianceAutomation Reports Snapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_ONBOARD,
      label: 'AppComplianceAutomation Onboard',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_TRIGGEREVALUATION,
      label: 'AppComplianceAutomation Trigger Evaluation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_REPORTS_WEBHOOKS,
      label: 'AppComplianceAutomation Reports Webhooks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_REPORTS_EVIDENCES,
      label: 'AppComplianceAutomation Reports Evidences',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_LISTINUSESTORAGEACCOUNTS,
      label: 'AppComplianceAutomation List In Use Storage Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_CHECKNAMEAVAILABILITY,
      label: 'AppComplianceAutomation Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_GETCOLLECTIONCOUNT,
      label: 'AppComplianceAutomation Get Collection Count',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_GETOVERVIEWSTATUS,
      label: 'AppComplianceAutomation Get Overview Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCOMPLIANCEAUTOMATION_REPORTS_SCOPINGCONFIGURATIONS,
      label: 'AppComplianceAutomation Reports Scoping Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_CONFIGURATIONSTORES,
      label: 'AppConfiguration Configuration Stores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_CONFIGURATIONSTORES_KEYVALUES,
      label: 'AppConfiguration Configuration Stores Key Values',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_CONFIGURATIONSTORES_EVENTGRIDFILTERS,
      label: 'AppConfiguration Configuration Stores Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_CHECKNAMEAVAILABILITY,
      label: 'AppConfiguration Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'AppConfiguration Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_LOCATIONS,
      label: 'AppConfiguration Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_LOCATIONS_OPERATIONSSTATUS,
      label: 'AppConfiguration Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_OPERATIONS,
      label: 'AppConfiguration Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_DELETEDCONFIGURATIONSTORES,
      label: 'AppConfiguration Deleted Configuration Stores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_LOCATIONS_DELETEDCONFIGURATIONSTORES,
      label: 'AppConfiguration Locations Deleted Configuration Stores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPCONFIGURATION_CONFIGURATIONSTORES_REPLICAS,
      label: 'AppConfiguration Configuration Stores Replicas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING,
      label: 'AppPlatform  Spring',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_OPERATIONRESULTS,
      label: 'AppPlatform  Spring Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_OPERATIONSTATUSES,
      label: 'AppPlatform  Spring Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_APPS,
      label: 'AppPlatform  Spring Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_APPS_OPERATIONRESULTS,
      label: 'AppPlatform  Spring Apps Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_APPS_OPERATIONSTATUSES,
      label: 'AppPlatform  Spring Apps Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_APPS_DEPLOYMENTS,
      label: 'AppPlatform  Spring Apps Deployments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_APPS_DEPLOYMENTS_OPERATIONRESULTS,
      label: 'AppPlatform  Spring Apps Deployments Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_APPS_DEPLOYMENTS_OPERATIONSTATUSES,
      label: 'AppPlatform  Spring Apps Deployments Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_CONFIGSERVERS,
      label: 'AppPlatform  Spring Config Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_CONFIGSERVERS_OPERATIONRESULTS,
      label: 'AppPlatform  Spring Config Servers Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_CONFIGSERVERS_OPERATIONSTATUSES,
      label: 'AppPlatform  Spring Config Servers Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_EUREKASERVERS,
      label: 'AppPlatform  Spring Eureka Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_EUREKASERVERS_OPERATIONRESULTS,
      label: 'AppPlatform  Spring Eureka Servers Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_SPRING_EUREKASERVERS_OPERATIONSTATUSES,
      label: 'AppPlatform  Spring Eureka Servers Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'AppPlatform Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_OPERATIONS,
      label: 'AppPlatform Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_LOCATIONS,
      label: 'AppPlatform Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_RUNTIMEVERSIONS,
      label: 'AppPlatform Runtime Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_LOCATIONS_OPERATIONRESULTS,
      label: 'AppPlatform Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPPLATFORM_LOCATIONS_OPERATIONSTATUS,
      label: 'AppPlatform Locations Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_APPSECURITY_OPERATIONSTATUSES,
      label: 'AppSecurity Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ARCNETWORKING_LOCATIONS,
      label: 'ArcNetworking Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ARCNETWORKING_LOCATIONS_OPERATIONSTATUSES,
      label: 'ArcNetworking Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ARCNETWORKING_ARCNWLOADBALANCERS,
      label: 'ArcNetworking Arc Nw Load Balancers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ATTESTATION_ATTESTATIONPROVIDERS,
      label: 'Attestation Attestation Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ATTESTATION_DEFAULTPROVIDERS,
      label: 'Attestation Default Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ATTESTATION_LOCATIONS,
      label: 'Attestation Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ATTESTATION_LOCATIONS_DEFAULTPROVIDER,
      label: 'Attestation Locations Default Provider',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ATTESTATION_OPERATIONS,
      label: 'Attestation Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEASSIGNMENTSCHEDULEREQUESTS,
      label: 'Authorization Role Assignment Schedule Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEELIGIBILITYSCHEDULEREQUESTS,
      label: 'Authorization Role Eligibility Schedule Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEASSIGNMENTSCHEDULES,
      label: 'Authorization Role Assignment Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEELIGIBILITYSCHEDULES,
      label: 'Authorization Role Eligibility Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEASSIGNMENTSCHEDULEINSTANCES,
      label: 'Authorization Role Assignment Schedule Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEELIGIBILITYSCHEDULEINSTANCES,
      label: 'Authorization Role Eligibility Schedule Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEMANAGEMENTPOLICIES,
      label: 'Authorization Role Management Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEMANAGEMENTPOLICYASSIGNMENTS,
      label: 'Authorization Role Management Policy Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ELIGIBLECHILDRESOURCES,
      label: 'Authorization Eligible Child Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEMANAGEMENTALERTS,
      label: 'Authorization Role Management Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEMANAGEMENTALERTCONFIGURATIONS,
      label: 'Authorization Role Management Alert Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEMANAGEMENTALERTDEFINITIONS,
      label: 'Authorization Role Management Alert Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEMANAGEMENTALERTOPERATIONS,
      label: 'Authorization Role Management Alert Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEASSIGNMENTS,
      label: 'Authorization Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEDEFINITIONS,
      label: 'Authorization Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_CLASSICADMINISTRATORS,
      label: 'Authorization Classic Administrators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_PERMISSIONS,
      label: 'Authorization Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_DENYASSIGNMENTS,
      label: 'Authorization Deny Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_LOCKS,
      label: 'Authorization Locks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_OPERATIONS,
      label: 'Authorization Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_POLICYDEFINITIONS,
      label: 'Authorization Policy Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_POLICYDEFINITIONS_VERSIONS,
      label: 'Authorization Policy Definitions Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_POLICYSETDEFINITIONS,
      label: 'Authorization Policy Set Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_POLICYSETDEFINITIONS_VERSIONS,
      label: 'Authorization Policy Set Definitions Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_POLICYASSIGNMENTS,
      label: 'Authorization Policy Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_POLICYEXEMPTIONS,
      label: 'Authorization Policy Exemptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_LISTPOLICYDEFINITIONVERSIONS,
      label: 'Authorization List Policy Definition Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_LISTPOLICYSETDEFINITIONVERSIONS,
      label: 'Authorization List Policy Set Definition Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_DATAALIASES,
      label: 'Authorization Data Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_DATAPOLICYMANIFESTS,
      label: 'Authorization Data Policy Manifests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_PROVIDEROPERATIONS,
      label: 'Authorization Provider Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ELEVATEACCESS,
      label: 'Authorization Elevate Access',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_CHECKACCESS,
      label: 'Authorization Check Access',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_BATCHRESOURCECHECKACCESS,
      label: 'Authorization Batch Resource Check Access',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_FINDORPHANROLEASSIGNMENTS,
      label: 'Authorization Find Orphan Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEASSIGNMENTSUSAGEMETRICS,
      label: 'Authorization Role Assignments Usage Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ACCESSREVIEWSCHEDULEDEFINITIONS,
      label: 'Authorization Access Review Schedule Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ACCESSREVIEWSCHEDULESETTINGS,
      label: 'Authorization Access Review Schedule Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ACCESSREVIEWHISTORYDEFINITIONS,
      label: 'Authorization Access Review History Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ROLEASSIGNMENTAPPROVALS,
      label: 'Authorization Role Assignment Approvals',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_PRIVATELINKASSOCIATIONS,
      label: 'Authorization Private Link Associations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_RESOURCEMANAGEMENTPRIVATELINKS,
      label: 'Authorization Resource Management Private Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_ENABLEPRIVATELINKNETWORKACCESS,
      label: 'Authorization  Enable Private Link Network Access',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_OPERATIONSTATUS,
      label: 'Authorization Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_DIAGNOSTICSETTINGS,
      label: 'Authorization Diagnostic Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTHORIZATION_DIAGNOSTICSETTINGSCATEGORIES,
      label: 'Authorization Diagnostic Settings Categories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMANAGE_CONFIGURATIONPROFILEASSIGNMENTS,
      label: 'Automanage Configuration Profile Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMANAGE_CONFIGURATIONPROFILES,
      label: 'Automanage Configuration Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMANAGE_CONFIGURATIONPROFILES_VERSIONS,
      label: 'Automanage Configuration Profiles Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMANAGE_BESTPRACTICES,
      label: 'Automanage Best Practices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMANAGE_BESTPRACTICES_VERSIONS,
      label: 'Automanage Best Practices Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMANAGE_OPERATIONS,
      label: 'Automanage Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMANAGE_SERVICEPRINCIPALS,
      label: 'Automanage Service Principals',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS,
      label: 'Automation Automation Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_DELETEDAUTOMATIONACCOUNTS,
      label: 'Automation Deleted Automation Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_RUNBOOKS,
      label: 'Automation Automation Accounts Runbooks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_CONFIGURATIONS,
      label: 'Automation Automation Accounts Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_WEBHOOKS,
      label: 'Automation Automation Accounts Webhooks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_OPERATIONS,
      label: 'Automation Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_SOFTWAREUPDATECONFIGURATIONS,
      label: 'Automation Automation Accounts Software Update Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_SOFTWAREUPDATECONFIGURATIONRUNS,
      label:
        'Automation Automation Accounts Software Update Configuration Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_SOFTWAREUPDATECONFIGURATIONMACHINERUNS,
      label:
        'Automation Automation Accounts Software Update Configuration Machine Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_JOBS,
      label: 'Automation Automation Accounts Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_PRIVATELINKRESOURCES,
      label: 'Automation Automation Accounts Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_PRIVATEENDPOINTCONNECTIONS,
      label: 'Automation Automation Accounts Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label:
        'Automation Automation Accounts Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_HYBRIDRUNBOOKWORKERGROUPS,
      label: 'Automation Automation Accounts Hybrid Runbook Worker Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_HYBRIDRUNBOOKWORKERGROUPS_HYBRIDRUNBOOKWORKERS,
      label:
        'Automation Automation Accounts Hybrid Runbook Worker Groups Hybrid Runbook Workers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTOMATION_AUTOMATIONACCOUNTS_AGENTREGISTRATIONINFORMATION,
      label: 'Automation Automation Accounts Agent Registration Information',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTONOMOUSDEVELOPMENTPLATFORM_OPERATIONS,
      label: 'AutonomousDevelopmentPlatform Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTONOMOUSDEVELOPMENTPLATFORM_LOCATIONS,
      label: 'AutonomousDevelopmentPlatform Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTONOMOUSDEVELOPMENTPLATFORM_LOCATIONS_OPERATIONSTATUSES,
      label: 'AutonomousDevelopmentPlatform Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTONOMOUSDEVELOPMENTPLATFORM_CHECKNAMEAVAILABILITY,
      label: 'AutonomousDevelopmentPlatform Checknameavailability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AUTONOMOUSDEVELOPMENTPLATFORM_WORKSPACES_EVENTGRIDFILTERS,
      label: 'AutonomousDevelopmentPlatform Workspaces Eventgridfilters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_LOCATIONS,
      label: 'AVS Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_LOCATIONS_CHECKQUOTAAVAILABILITY,
      label: 'AVS Locations Check Quota Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_LOCATIONS_CHECKTRIALAVAILABILITY,
      label: 'AVS Locations Check Trial Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_OPERATIONS,
      label: 'AVS Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS,
      label: 'AVS Private Clouds',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_ADDONS,
      label: 'AVS Private Clouds Addons',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_AUTHORIZATIONS,
      label: 'AVS Private Clouds Authorizations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_CLOUDLINKS,
      label: 'AVS Private Clouds Cloud Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_CLUSTERS,
      label: 'AVS Private Clouds Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_CLUSTERS_DATASTORES,
      label: 'AVS Private Clouds Clusters Datastores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_CLUSTERS_PLACEMENTPOLICIES,
      label: 'AVS Private Clouds Clusters Placement Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_CLUSTERS_VIRTUALMACHINES,
      label: 'AVS Private Clouds Clusters Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_EVENTGRIDFILTERS,
      label: 'AVS Private Clouds Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_GLOBALREACHCONNECTIONS,
      label: 'AVS Private Clouds Global Reach Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_HCXENTERPRISESITES,
      label: 'AVS Private Clouds Hcx Enterprise Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_SCRIPTEXECUTIONS,
      label: 'AVS Private Clouds Script Executions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_SCRIPTPACKAGES,
      label: 'AVS Private Clouds Script Packages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_SCRIPTPACKAGES_SCRIPTCMDLETS,
      label: 'AVS Private Clouds Script Packages Script Cmdlets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS,
      label: 'AVS Private Clouds Workload Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_DHCPCONFIGURATIONS,
      label: 'AVS Private Clouds Workload Networks Dhcp Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_DNSSERVICES,
      label: 'AVS Private Clouds Workload Networks Dns Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_DNSZONES,
      label: 'AVS Private Clouds Workload Networks Dns Zones',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_GATEWAYS,
      label: 'AVS Private Clouds Workload Networks Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_PORTMIRRORINGPROFILES,
      label: 'AVS Private Clouds Workload Networks Port Mirroring Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_PUBLICIPS,
      label: 'AVS Private Clouds Workload Networks Public I Ps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_SEGMENTS,
      label: 'AVS Private Clouds Workload Networks Segments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_VIRTUALMACHINES,
      label: 'AVS Private Clouds Workload Networks Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AVS_PRIVATECLOUDS_WORKLOADNETWORKS_VMGROUPS,
      label: 'AVS Private Clouds Workload Networks Vm Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AWSCONNECTOR_LOCATIONS,
      label: 'AwsConnector  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AWSCONNECTOR_OPERATIONS,
      label: 'AwsConnector  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREACTIVEDIRECTORY_CIAMDIRECTORIES,
      label: 'AzureActiveDirectory Ciam Directories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREACTIVEDIRECTORY_GUESTUSAGES,
      label: 'AzureActiveDirectory Guest Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREACTIVEDIRECTORY_B2CDIRECTORIES,
      label: 'AzureActiveDirectory B2c Directories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREACTIVEDIRECTORY_CHECKNAMEAVAILABILITY,
      label: 'AzureActiveDirectory Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREACTIVEDIRECTORY_OPERATIONS,
      label: 'AzureActiveDirectory Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREACTIVEDIRECTORY_B2CTENANTS,
      label: 'AzureActiveDirectory B2ctenants',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREACTIVEDIRECTORY_OPERATIONSTATUSES,
      label: 'AzureActiveDirectory Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_LOCATIONS,
      label: 'AzureArcData  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_LOCATIONS_OPERATIONSTATUSES,
      label: 'AzureArcData  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_DATACONTROLLERS,
      label: 'AzureArcData  Data Controllers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_SQLMANAGEDINSTANCES,
      label: 'AzureArcData  Sql Managed Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_POSTGRESINSTANCES,
      label: 'AzureArcData  Postgres Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_SQLSERVERINSTANCES,
      label: 'AzureArcData  Sql Server Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_OPERATIONS,
      label: 'AzureArcData  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_DATACONTROLLERS_ACTIVEDIRECTORYCONNECTORS,
      label: 'AzureArcData  Data Controllers  Active Directory Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_SQLSERVERINSTANCES_DATABASES,
      label: 'AzureArcData  Sql Server Instances  Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_SQLMANAGEDINSTANCES_FAILOVERGROUPS,
      label: 'AzureArcData  Sql Managed Instances  Failover Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREARCDATA_SQLSERVERINSTANCES_AVAILABILITYGROUPS,
      label: 'AzureArcData  Sql Server Instances  Availability Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_AUTOPILOTENVIRONMENTS,
      label: 'AzureCIS Autopilot Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_LOCATIONS,
      label: 'AzureCIS  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_LOCATIONS_OPERATIONSTATUSES,
      label: 'AzureCIS  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_DSTSSERVICEACCOUNTS,
      label: 'AzureCIS Dsts Service Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_DSTSSERVICECLIENTIDENTITIES,
      label: 'AzureCIS Dsts Service Client Identities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_PLANNEDQUOTAS,
      label: 'AzureCIS Planned Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_DSMSALLOWLISTS,
      label: 'AzureCIS Dsms Allowlists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_DSMSROOTFOLDERS,
      label: 'AzureCIS Dsms Root Folders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURECIS_DSTSAPPLICATIONS,
      label: 'AzureCIS Dsts Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURELARGEINSTANCE_AZURELARGEINSTANCES,
      label: 'AzureLargeInstance Azure Large Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURELARGEINSTANCE_AZURELARGESTORAGEINSTANCES,
      label: 'AzureLargeInstance Azure Large Storage Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURELARGEINSTANCE_LOCATIONS,
      label: 'AzureLargeInstance Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURELARGEINSTANCE_LOCATIONS_OPERATIONSSTATUS,
      label: 'AzureLargeInstance Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURELARGEINSTANCE_OPERATIONS,
      label: 'AzureLargeInstance Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPERCEPT_CHECKNAMEAVAILABILITY,
      label: 'AzurePercept Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPERCEPT_OPERATIONS,
      label: 'AzurePercept Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPLAYWRIGHTSERVICE_OPERATIONS,
      label: 'AzurePlaywrightService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPLAYWRIGHTSERVICE_CHECKNAMEAVAILABILITY,
      label: 'AzurePlaywrightService Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPLAYWRIGHTSERVICE_LOCATIONS,
      label: 'AzurePlaywrightService  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPLAYWRIGHTSERVICE_LOCATIONS_OPERATIONSTATUSES,
      label: 'AzurePlaywrightService  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPLAYWRIGHTSERVICE_ACCOUNTS,
      label: 'AzurePlaywrightService Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPLAYWRIGHTSERVICE_REGISTEREDSUBSCRIPTIONS,
      label: 'AzurePlaywrightService Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZUREPLAYWRIGHTSERVICE_LOCATIONS_QUOTAS,
      label: 'AzurePlaywrightService  Locations  Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESCAN_SCANNINGACCOUNTS,
      label: 'AzureScan Scanning Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESCAN_LOCATIONS,
      label: 'AzureScan Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESCAN_LOCATIONS_OPERATIONSTATUSES,
      label: 'AzureScan Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESCAN_OPERATIONS,
      label: 'AzureScan  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESCAN_CHECKNAMEAVAILABILITY,
      label: 'AzureScan Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_CATALOGS,
      label: 'AzureSphere Catalogs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_CATALOGS_PRODUCTS,
      label: 'AzureSphere Catalogs Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_CATALOGS_PRODUCTS_DEVICEGROUPS,
      label: 'AzureSphere Catalogs Products Devicegroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_LOCATIONS,
      label: 'AzureSphere Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_CATALOGS_CERTIFICATES,
      label: 'AzureSphere Catalogs Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_CATALOGS_IMAGES,
      label: 'AzureSphere Catalogs Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_OPERATIONS,
      label: 'AzureSphere Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_LOCATIONS_OPERATIONSTATUSES,
      label: 'AzureSphere Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_CATALOGS_PRODUCTS_DEVICEGROUPS_DEVICES,
      label: 'AzureSphere Catalogs Products Devicegroups Devices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESPHERE_CATALOGS_PRODUCTS_DEVICEGROUPS_DEPLOYMENTS,
      label: 'AzureSphere Catalogs Products Devicegroups Deployments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACK_OPERATIONS,
      label: 'AzureStack Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACK_REGISTRATIONS,
      label: 'AzureStack Registrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACK_REGISTRATIONS_PRODUCTS,
      label: 'AzureStack Registrations Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACK_REGISTRATIONS_CUSTOMERSUBSCRIPTIONS,
      label: 'AzureStack Registrations Customer Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACK_CLOUDMANIFESTFILES,
      label: 'AzureStack Cloud Manifest Files',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACK_LINKEDSUBSCRIPTIONS,
      label: 'AzureStack Linked Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACK_GENERATEDEPLOYMENTLICENSE,
      label: 'AzureStack Generate Deployment License',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_OPERATIONS,
      label: 'AzureStackHCI Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_LOCATIONS,
      label: 'AzureStackHCI Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_LOCATIONS_OPERATIONSTATUSES,
      label: 'AzureStackHCI Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_GALLERYIMAGES,
      label: 'AzureStackHCI Gallery Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_NETWORKINTERFACES,
      label: 'AzureStackHCI Network Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_VIRTUALMACHINES,
      label: 'AzureStackHCI Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_VIRTUALNETWORKS,
      label: 'AzureStackHCI Virtual Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_VIRTUALHARDDISKS,
      label: 'AzureStackHCI Virtual Hard Disks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS,
      label: 'AzureStackHCI Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_ARCSETTINGS,
      label: 'AzureStackHCI Clusters Arc Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_ARCSETTINGS_EXTENSIONS,
      label: 'AzureStackHCI Clusters Arc Settings Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_VIRTUALMACHINES_EXTENSIONS,
      label: 'AzureStackHCI Virtual Machines Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_VIRTUALMACHINES_HYBRIDIDENTITYMETADATA,
      label: 'AzureStackHCI Virtual Machines Hybrididentitymetadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_PUBLISHERS,
      label: 'AzureStackHCI Clusters Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_OFFERS,
      label: 'AzureStackHCI Clusters Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_PUBLISHERS_OFFERS,
      label: 'AzureStackHCI Clusters Publishers Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_PUBLISHERS_OFFERS_SKUS,
      label: 'AzureStackHCI Clusters Publishers Offers Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_MARKETPLACEGALLERYIMAGES,
      label: 'AzureStackHCI Marketplace Gallery Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_STORAGECONTAINERS,
      label: 'AzureStackHCI Storage Containers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_UPDATES,
      label: 'AzureStackHCI Clusters Updates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_UPDATES_UPDATERUNS,
      label: 'AzureStackHCI Clusters Updates Update Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_UPDATESUMMARIES,
      label: 'AzureStackHCI Clusters Update Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_REGISTEREDSUBSCRIPTIONS,
      label: 'AzureStackHCI Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_VIRTUALMACHINEINSTANCES,
      label: 'AzureStackHCI Virtual Machine Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_DEPLOYMENTSETTINGS,
      label: 'AzureStackHCI Clusters Deployment Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_EDGEDEVICES,
      label: 'AzureStackHCI Edge Devices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_LOGICALNETWORKS,
      label: 'AzureStackHCI Logical Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_AZURESTACKHCI_CLUSTERS_SECURITYSETTINGS,
      label: 'AzureStackHCI Clusters Security Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BACKUPSOLUTIONS_VMWAREAPPLICATIONS,
      label: 'BackupSolutions  V Mware Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BACKUPSOLUTIONS_LOCATIONS,
      label: 'BackupSolutions Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BACKUPSOLUTIONS_LOCATIONS_OPERATIONSTATUSES,
      label: 'BackupSolutions Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BACKUPSOLUTIONS_OPERATIONS,
      label: 'BackupSolutions Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BAREMETALINFRASTRUCTURE_BAREMETALINSTANCES,
      label: 'BareMetalInfrastructure Bare Metal Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BAREMETALINFRASTRUCTURE_BAREMETALSTORAGEINSTANCES,
      label: 'BareMetalInfrastructure Bare Metal Storage Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BAREMETALINFRASTRUCTURE_LOCATIONS,
      label: 'BareMetalInfrastructure Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BAREMETALINFRASTRUCTURE_LOCATIONS_OPERATIONSSTATUS,
      label: 'BareMetalInfrastructure Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BAREMETALINFRASTRUCTURE_OPERATIONS,
      label: 'BareMetalInfrastructure Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS,
      label: 'Batch Batch Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_POOLS,
      label: 'Batch Batch Accounts Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_DETECTORS,
      label: 'Batch Batch Accounts Detectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_CERTIFICATES,
      label: 'Batch Batch Accounts Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_OPERATIONRESULTS,
      label: 'Batch Batch Accounts Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_POOLOPERATIONRESULTS,
      label: 'Batch Batch Accounts Pool Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_CERTIFICATEOPERATIONRESULTS,
      label: 'Batch Batch Accounts Certificate Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_PRIVATEENDPOINTCONNECTIONPROXYRESULTS,
      label: 'Batch Batch Accounts Private Endpoint Connection Proxy Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_BATCHACCOUNTS_PRIVATEENDPOINTCONNECTIONRESULTS,
      label: 'Batch Batch Accounts Private Endpoint Connection Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_OPERATIONS,
      label: 'Batch Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_LOCATIONS,
      label: 'Batch Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_LOCATIONS_QUOTAS,
      label: 'Batch Locations Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Batch Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_LOCATIONS_ACCOUNTOPERATIONRESULTS,
      label: 'Batch Locations Account Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_LOCATIONS_VIRTUALMACHINESKUS,
      label: 'Batch Locations Virtual Machine Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BATCH_LOCATIONS_CLOUDSERVICESKUS,
      label: 'Batch Locations Cloud Service Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGPERIODS,
      label: 'Billing Billing Periods',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_INVOICES,
      label: 'Billing Invoices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_ENROLLMENTACCOUNTS,
      label: 'Billing Enrollment Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_PERMISSIONREQUESTS,
      label: 'Billing Permission Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_PERMISSIONREQUESTS,
      label: 'Billing Billing Accounts Permission Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ASSOCIATEDTENANTS,
      label: 'Billing Billing Accounts Associated Tenants',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGROLEDEFINITIONS,
      label: 'Billing Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGROLEASSIGNMENTS,
      label: 'Billing Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_CREATEBILLINGROLEASSIGNMENT,
      label: 'Billing Create Billing Role Assignment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CREATEBILLINGROLEASSIGNMENT,
      label: 'Billing Billing Accounts Create Billing Role Assignment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_CREATEBILLINGROLEASSIGNMENT,
      label:
        'Billing Billing Accounts Billing Profiles Create Billing Role Assignment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_CREATEBILLINGROLEASSIGNMENT,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Create Billing Role Assignment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_CREATEBILLINGROLEASSIGNMENT,
      label:
        'Billing Billing Accounts Customers Create Billing Role Assignment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGPERMISSIONS,
      label: 'Billing Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGROLEDEFINITIONS,
      label: 'Billing Billing Accounts Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGROLEASSIGNMENTS,
      label: 'Billing Billing Accounts Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPERMISSIONS,
      label: 'Billing Billing Accounts Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS,
      label: 'Billing Billing Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILESSUMMARIES,
      label: 'Billing Billing Accounts Billing Profiles Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_BILLINGROLEDEFINITIONS,
      label:
        'Billing Billing Accounts Billing Profiles Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_BILLINGROLEASSIGNMENTS,
      label:
        'Billing Billing Accounts Billing Profiles Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_BILLINGPERMISSIONS,
      label: 'Billing Billing Accounts Billing Profiles Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS,
      label: 'Billing Billing Accounts Customers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_CUSTOMERS,
      label: 'Billing Billing Accounts Billing Profiles Customers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INSTRUCTIONS,
      label: 'Billing Billing Accounts Billing Profiles Instructions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_BILLINGSUBSCRIPTIONS,
      label: 'Billing Billing Accounts Customers Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_PRODUCTS,
      label: 'Billing Billing Accounts Customers Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_TRANSACTIONS,
      label: 'Billing Billing Accounts Customers Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS,
      label: 'Billing Billing Accounts Invoice Sections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS,
      label: 'Billing Billing Accounts Billing Profiles Invoice Sections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_BILLINGROLEDEFINITIONS,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_BILLINGROLEASSIGNMENTS,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_BILLINGPERMISSIONS,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_BILLINGROLEDEFINITIONS,
      label: 'Billing Billing Accounts Customers Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_CUSTOMERS_BILLINGROLEDEFINITIONS,
      label:
        'Billing Billing Accounts Billing Profiles Customers Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_BILLINGROLEASSIGNMENTS,
      label: 'Billing Billing Accounts Customers Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_CUSTOMERS_BILLINGROLEASSIGNMENTS,
      label:
        'Billing Billing Accounts Billing Profiles Customers Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_BILLINGPERMISSIONS,
      label: 'Billing Billing Accounts Customers Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_CUSTOMERS_BILLINGPERMISSIONS,
      label:
        'Billing Billing Accounts Billing Profiles Customers Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_ELEVATE,
      label: 'Billing Billing Accounts Invoice Sections Elevate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CREATEINVOICESECTIONOPERATIONS,
      label: 'Billing Billing Accounts Create Invoice Section Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_PATCHOPERATIONS,
      label: 'Billing Billing Accounts Patch Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_PATCHOPERATIONS,
      label: 'Billing Billing Accounts Invoice Sections Patch Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_PRODUCTMOVEOPERATIONS,
      label:
        'Billing Billing Accounts Invoice Sections Product Move Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_BILLINGSUBSCRIPTIONMOVEOPERATIONS,
      label:
        'Billing Billing Accounts Invoice Sections Billing Subscription Move Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_LISTINVOICESECTIONSWITHCREATESUBSCRIPTIONPERMISSION,
      label:
        'Billing Billing Accounts List Invoice Sections With Create Subscription Permission',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES,
      label: 'Billing Billing Accounts Billing Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_PATCHOPERATIONS,
      label: 'Billing Billing Accounts  Billing Profiles Patch Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_DEPARTMENTS,
      label: 'Billing Departments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_DEPARTMENTS,
      label: 'Billing Billing Accounts Departments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_DEPARTMENTS,
      label: 'Billing Billing Accounts Billing Profiles Departments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_NOTIFICATIONCONTACTS,
      label: 'Billing Billing Accounts Notification Contacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_NOTIFICATIONCONTACTS,
      label: 'Billing Billing Accounts Billing Profiles Notification Contacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_DEPARTMENTS_BILLINGROLEDEFINITIONS,
      label: 'Billing Billing Accounts Departments Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_DEPARTMENTS_BILLINGROLEDEFINITIONS,
      label:
        'Billing Billing Accounts Billing Profiles Departments Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_DEPARTMENTS_BILLINGROLEASSIGNMENTS,
      label: 'Billing Billing Accounts Departments Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_DEPARTMENTS_BILLINGROLEASSIGNMENTS,
      label:
        'Billing Billing Accounts Billing Profiles Departments Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_DEPARTMENTS_BILLINGPERMISSIONS,
      label: 'Billing Billing Accounts Departments Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_DEPARTMENTS_BILLINGPERMISSIONS,
      label:
        'Billing Billing Accounts Billing Profiles Departments Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ENROLLMENTACCOUNTS,
      label: 'Billing Billing Accounts Enrollment Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_DEPARTMENTS_ENROLLMENTACCOUNTS,
      label: 'Billing Billing Accounts Departments Enrollment Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_ENROLLMENTACCOUNTS,
      label: 'Billing Billing Accounts Billing Profiles Enrollment Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_DEPARTMENTS_ENROLLMENTACCOUNTS,
      label:
        'Billing Billing Accounts Billing Profiles Departments Enrollment Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ENROLLMENTACCOUNTS_BILLINGROLEDEFINITIONS,
      label:
        'Billing Billing Accounts Enrollment Accounts Billing Role Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ENROLLMENTACCOUNTS_BILLINGROLEASSIGNMENTS,
      label:
        'Billing Billing Accounts Enrollment Accounts Billing Role Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ENROLLMENTACCOUNTS_BILLINGPERMISSIONS,
      label: 'Billing Billing Accounts Enrollment Accounts Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_ENROLLMENTACCOUNTS_BILLINGPERMISSIONS,
      label:
        'Billing Billing Accounts Billing Profiles Enrollment Accounts Billing Permissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ENROLLMENTACCOUNTS_BILLINGSUBSCRIPTIONS,
      label:
        'Billing Billing Accounts Enrollment Accounts Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_DEPARTMENTS_BILLINGSUBSCRIPTIONS,
      label: 'Billing Billing Accounts Departments Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_PAYMENTMETHODS,
      label: 'Billing Billing Accounts Billing Profiles Payment Methods',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_AVAILABLEBALANCE,
      label: 'Billing Billing Accounts Available Balance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_AVAILABLEBALANCE,
      label: 'Billing Billing Accounts Billing Profiles Available Balance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICES,
      label: 'Billing Billing Accounts Invoices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICES,
      label: 'Billing Billing Accounts Billing Profiles Invoices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_TRANSACTIONS,
      label: 'Billing Billing Accounts Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_TRANSACTIONS,
      label: 'Billing Billing Accounts Billing Profiles Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_TRANSACTIONS,
      label: 'Billing Billing Accounts Invoice Sections Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_TRANSACTIONS,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICES_TRANSACTIONS,
      label: 'Billing Billing Accounts Billing Profiles Invoices Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICES_TRANSACTIONS,
      label: 'Billing Billing Accounts Invoices Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICES_SUMMARY,
      label: 'Billing Billing Accounts Invoices Summary',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_VALIDATEDELETEBILLINGPROFILEELIGIBILITY,
      label:
        'Billing Billing Accounts Billing Profiles Validate Delete Billing Profile Eligibility',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_VALIDATEDELETEINVOICESECTIONELIGIBILITY,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Validate Delete Invoice Section Eligibility',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICES_TRANSACTIONSUMMARY,
      label: 'Billing Billing Accounts Invoices Transaction Summary',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGSUBSCRIPTIONS,
      label: 'Billing Billing Accounts Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGSUBSCRIPTIONALIASES,
      label: 'Billing Billing Accounts Billing Subscription Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGSUBSCRIPTIONS_INVOICES,
      label: 'Billing Billing Accounts Billing Subscriptions Invoices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGSUBSCRIPTIONS_POLICIES,
      label: 'Billing Billing Accounts Billing Subscriptions Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_BILLINGSUBSCRIPTIONS,
      label: 'Billing Billing Accounts Billing Profiles Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_DEPARTMENTS_BILLINGSUBSCRIPTIONS,
      label:
        'Billing Billing Accounts Billing Profiles Departments Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_ENROLLMENTACCOUNTS_BILLINGSUBSCRIPTIONS,
      label:
        'Billing Billing Accounts Billing Profiles Enrollment Accounts Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_BILLINGSUBSCRIPTIONS,
      label: 'Billing Billing Accounts Invoice Sections Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_BILLINGSUBSCRIPTIONS,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Billing Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_PRODUCTS,
      label: 'Billing Billing Accounts Invoice Sections Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_PRODUCTS,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_PRODUCTS_UPDATEAUTORENEW,
      label:
        'Billing Billing Accounts Invoice Sections Products Update Auto Renew',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_PRODUCTS_UPDATEAUTORENEW,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Products Update Auto Renew',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_PRODUCTS,
      label: 'Billing Billing Accounts Billing Profiles Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_PRODUCTS,
      label: 'Billing Billing Accounts Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_OPERATIONS,
      label: 'Billing Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_INITIATETRANSFER,
      label: 'Billing Billing Accounts Invoice Sections Initiate Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_INITIATETRANSFER,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Initiate Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_TRANSFERS,
      label: 'Billing Billing Accounts Invoice Sections Transfers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_TRANSFERS,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Transfers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_TRANSFERS_ACCEPTTRANSFER,
      label: 'Billing Transfers Accept Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_TRANSFERS,
      label: 'Billing Transfers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_TRANSFERS_DECLINETRANSFER,
      label: 'Billing Transfers Decline Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_TRANSFERS_VALIDATETRANSFER,
      label: 'Billing Transfers Validate Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_INITIATETRANSFER,
      label: 'Billing Billing Accounts Customers Initiate Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_TRANSFERS,
      label: 'Billing Billing Accounts Customers Transfers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_TRANSFERSUPPORTEDACCOUNTS,
      label: 'Billing Billing Accounts Customers Transfer Supported Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGPROPERTY,
      label: 'Billing Billing Property',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_POLICIES,
      label: 'Billing Billing Accounts Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_POLICIES,
      label: 'Billing Billing Accounts Billing Profiles Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_CUSTOMERS_POLICIES,
      label: 'Billing Billing Accounts Customers Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICES_PRICESHEET,
      label: 'Billing Billing Accounts Billing Profiles Invoices Pricesheet',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_PRICESHEET,
      label: 'Billing Billing Accounts Billing Profiles Pricesheet',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_BILLINGSUBSCRIPTIONS_TRANSFER,
      label:
        'Billing Billing Accounts Invoice Sections Billing Subscriptions Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_PRODUCTS_TRANSFER,
      label: 'Billing Billing Accounts Invoice Sections Products Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICESECTIONS_PRODUCTS_TRANSFER,
      label:
        'Billing Billing Accounts Billing Profiles Invoice Sections Products Transfer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICESECTIONS_PRODUCTTRANSFERSRESULTS,
      label:
        'Billing Billing Accounts Invoice Sections Product Transfers Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_AGREEMENTS,
      label: 'Billing Billing Accounts Agreements',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_LINEOFCREDIT,
      label: 'Billing Billing Accounts Line Of Credit',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_PAYMENTMETHODS,
      label: 'Billing Billing Accounts Payment Methods',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_PAYMENTMETHODS,
      label: 'Billing Payment Methods',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_PAYMENTMETHODLINKS,
      label: 'Billing Billing Accounts Billing Profiles Payment Method Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_PAYABLEOVERAGE,
      label: 'Billing Billing Accounts Payable Overage',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_PAYNOW,
      label: 'Billing Billing Accounts Pay Now',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_RESERVATIONORDERS,
      label: 'Billing Billing Accounts Reservation Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_RESERVATIONORDERS_RESERVATIONS,
      label: 'Billing Billing Accounts Reservation Orders Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_RESERVATIONS,
      label: 'Billing Billing Accounts Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_RESERVATIONS,
      label: 'Billing Billing Accounts Billing Profiles Reservations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_VALIDATEDETACHPAYMENTMETHODELIGIBILITY,
      label:
        'Billing Billing Accounts Billing Profiles Validate Detach Payment Method Eligibility',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_VALIDATEADDRESS,
      label: 'Billing Validate Address',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_PROMOTIONS,
      label: 'Billing Promotions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_PROMOTIONS_CHECKELIGIBILITY,
      label: 'Billing Promotions Checkeligibility',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGSUBSCRIPTIONS_ELEVATEROLE,
      label: 'Billing Billing Accounts Billing Subscriptions Elevate Role',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_APPLIEDRESERVATIONORDERS,
      label: 'Billing Billing Accounts Applied Reservation Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_PROMOTIONALCREDITS,
      label: 'Billing Promotional Credits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_PROMOTIONALCREDITS,
      label: 'Billing Billing Accounts Promotional Credits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_SAVINGSPLANORDERS_SAVINGSPLANS,
      label: 'Billing Billing Accounts Savings Plan Orders Savings Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_SAVINGSPLANORDERS,
      label: 'Billing Billing Accounts Savings Plan Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_SAVINGSPLANS,
      label: 'Billing Billing Accounts Savings Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ALERTS,
      label: 'Billing Billing Accounts Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_ALERTS,
      label: 'Billing Billing Accounts Billing Profiles Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_LISTPRODUCTRECOMMENDATIONS,
      label: 'Billing Billing Accounts List Product Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INCENTIVESCHEDULES,
      label: 'Billing Billing Accounts Incentive Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INCENTIVESCHEDULES_MILESTONES,
      label: 'Billing Billing Accounts Incentive Schedules Milestones',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_OPERATIONSTATUS,
      label: 'Billing Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_TRANSFERS_OPERATIONSTATUS,
      label: 'Billing Transfers Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_OPERATIONRESULTS,
      label: 'Billing Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_OPERATIONRESULTS,
      label: 'Billing Billing Accounts Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_INVOICES_OPERATIONRESULTS,
      label:
        'Billing Billing Accounts Billing Profiles Invoices Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGPROFILES_PRICESHEETDOWNLOADOPERATIONS,
      label:
        'Billing Billing Accounts Billing Profiles Pricesheet Download Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGSUBSCRIPTIONS_OPERATIONRESULTS,
      label: 'Billing Billing Accounts Billing Subscriptions Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_BILLINGSUBSCRIPTIONS_INVOICES_OPERATIONRESULTS,
      label:
        'Billing Billing Accounts Billing Subscriptions Invoices Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_ENROLLMENTACCOUNTS_ACTIVATIONSTATUS,
      label: 'Billing Billing Accounts Enrollment Accounts Activation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_BILLINGACCOUNTS_INVOICES_OPERATIONRESULTS,
      label: 'Billing Billing Accounts Invoices Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLING_PROMOTIONALCREDITS_OPERATIONRESULTS,
      label: 'Billing Promotional Credits Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_SAVINGSPLANORDERS,
      label: 'BillingBenefits Savings Plan Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_SAVINGSPLANORDERS_SAVINGSPLANS,
      label: 'BillingBenefits Savings Plan Orders Savings Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_SAVINGSPLANORDERS_RETURN,
      label: 'BillingBenefits Savings Plan Orders Return',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_VALIDATE,
      label: 'BillingBenefits Validate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_CALCULATEMIGRATIONCOST,
      label: 'BillingBenefits Calculate Migration Cost',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_OPERATIONRESULTS,
      label: 'BillingBenefits Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_OPERATIONS,
      label: 'BillingBenefits Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_SAVINGSPLANORDERALIASES,
      label: 'BillingBenefits Savings Plan Order Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_RESERVATIONORDERALIASES,
      label: 'BillingBenefits Reservation Order Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_SAVINGSPLANS,
      label: 'BillingBenefits Savings Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_INCENTIVESCHEDULES,
      label: 'BillingBenefits Incentive Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_INCENTIVESCHEDULES_MILESTONES,
      label: 'BillingBenefits Incentive Schedules Milestones',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_MACCS,
      label: 'BillingBenefits Maccs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_MACCS_CONTRIBUTORS,
      label: 'BillingBenefits Maccs Contributors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BILLINGBENEFITS_LISTSELLERRESOURCES,
      label: 'BillingBenefits List Seller Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BING_LOCATIONS,
      label: 'Bing Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BING_ACCOUNTS_SKUS,
      label: 'Bing Accounts Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BING_ACCOUNTS_USAGES,
      label: 'Bing Accounts Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BING_REGISTEREDSUBSCRIPTIONS,
      label: 'Bing Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BING_OPERATIONS,
      label: 'Bing Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BING_LOCATIONS_OPERATIONSTATUSES,
      label: 'Bing Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BING_ACCOUNTS,
      label: 'Bing Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLOCKCHAINTOKENS_OPERATIONS,
      label: 'BlockchainTokens  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_BLUEPRINTS,
      label: 'Blueprint Blueprints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_BLUEPRINTS_ARTIFACTS,
      label: 'Blueprint Blueprints Artifacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_BLUEPRINTS_VERSIONS,
      label: 'Blueprint Blueprints Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_BLUEPRINTS_VERSIONS_ARTIFACTS,
      label: 'Blueprint Blueprints Versions Artifacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_BLUEPRINTASSIGNMENTS,
      label: 'Blueprint Blueprint Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_BLUEPRINTASSIGNMENTS_OPERATIONS,
      label: 'Blueprint Blueprint Assignments Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_BLUEPRINTASSIGNMENTS_ASSIGNMENTOPERATIONS,
      label: 'Blueprint Blueprint Assignments Assignment Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BLUEPRINT_OPERATIONS,
      label: 'Blueprint Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_BOTSERVICES,
      label: 'BotService Bot Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_BOTSERVICES_CHANNELS,
      label: 'BotService Bot Services Channels',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_BOTSERVICES_CONNECTIONS,
      label: 'BotService Bot Services Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_LISTAUTHSERVICEPROVIDERS,
      label: 'BotService List Auth Service Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_LISTQNAMAKERENDPOINTKEYS,
      label: 'BotService List Qn A Maker Endpoint Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_HOSTSETTINGS,
      label: 'BotService Host Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_CHECKNAMEAVAILABILITY,
      label: 'BotService Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_LOCATIONS,
      label: 'BotService Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'BotService Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_OPERATIONS,
      label: 'BotService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_BOTSERVICES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'BotService Bot Services Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_BOTSERVICES_PRIVATEENDPOINTCONNECTIONS,
      label: 'BotService Bot Services Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_BOTSERVICES_PRIVATELINKRESOURCES,
      label: 'BotService Bot Services Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_BOTSERVICE_OPERATIONRESULTS,
      label: 'BotService Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDIS,
      label: 'Cache  Redis',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDIS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'Cache  Redis Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDIS_PRIVATEENDPOINTCONNECTIONPROXIES_VALIDATE,
      label: 'Cache  Redis Private Endpoint Connection Proxies Validate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDIS_PRIVATEENDPOINTCONNECTIONS,
      label: 'Cache  Redis Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDIS_PRIVATELINKRESOURCES,
      label: 'Cache  Redis Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_LOCATIONS_ASYNCOPERATIONS,
      label: 'Cache Locations Async Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_LOCATIONS,
      label: 'Cache Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_LOCATIONS_OPERATIONRESULTS,
      label: 'Cache Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_LOCATIONS_OPERATIONSSTATUS,
      label: 'Cache Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_CHECKNAMEAVAILABILITY,
      label: 'Cache Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_OPERATIONS,
      label: 'Cache Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE,
      label: 'Cache Redis Enterprise',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'Cache  Redis Enterprise Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE_PRIVATEENDPOINTCONNECTIONPROXIES_VALIDATE,
      label:
        'Cache  Redis Enterprise Private Endpoint Connection Proxies Validate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE_PRIVATEENDPOINTCONNECTIONPROXIES_OPERATIONRESULTS,
      label:
        'Cache  Redis Enterprise Private Endpoint Connection Proxies Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE_PRIVATEENDPOINTCONNECTIONS,
      label: 'Cache  Redis Enterprise Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE_PRIVATEENDPOINTCONNECTIONS_OPERATIONRESULTS,
      label:
        'Cache  Redis Enterprise Private Endpoint Connections Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE_PRIVATELINKRESOURCES,
      label: 'Cache  Redis Enterprise Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDISENTERPRISE_DATABASES,
      label: 'Cache Redis Enterprise Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Cache Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CACHE_REDIS_EVENTGRIDFILTERS,
      label: 'Cache  Redis  Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CARBON_CARBONEMISSIONREPORTS,
      label: 'Carbon Carbon Emission Reports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CARBON_QUERYCARBONEMISSIONDATAAVAILABLEDATERANGE,
      label: 'Carbon Query Carbon Emission Data Available Date Range',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CARBON_OPERATIONS,
      label: 'Carbon Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES,
      label: 'Cdn Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_ENDPOINTS,
      label: 'Cdn Profiles Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_ENDPOINTS_ORIGINS,
      label: 'Cdn Profiles Endpoints Origins',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_ENDPOINTS_ORIGINGROUPS,
      label: 'Cdn Profiles Endpoints Origingroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_ENDPOINTS_CUSTOMDOMAINS,
      label: 'Cdn Profiles Endpoints Customdomains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS,
      label: 'Cdn Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS,
      label: 'Cdn Operationresults Profileresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_ENDPOINTRESULTS,
      label: 'Cdn Operationresults Profileresults Endpointresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_ENDPOINTRESULTS_ORIGINRESULTS,
      label:
        'Cdn Operationresults Profileresults Endpointresults Originresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_ENDPOINTRESULTS_ORIGINGROUPRESULTS,
      label:
        'Cdn Operationresults Profileresults Endpointresults Origingroupresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_ENDPOINTRESULTS_CUSTOMDOMAINRESULTS,
      label:
        'Cdn Operationresults Profileresults Endpointresults Customdomainresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_CHECKNAMEAVAILABILITY,
      label: 'Cdn Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_CHECKENDPOINTNAMEAVAILABILITY,
      label: 'Cdn Check Endpoint Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_CHECKRESOURCEUSAGE,
      label: 'Cdn Check Resource Usage',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_VALIDATEPROBE,
      label: 'Cdn Validate Probe',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_CANMIGRATE,
      label: 'Cdn Can Migrate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_MIGRATE,
      label: 'Cdn Migrate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONS,
      label: 'Cdn Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_EDGENODES,
      label: 'Cdn Edgenodes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_CDNWEBAPPLICATIONFIREWALLPOLICIES,
      label: 'Cdn  Cdn Web Application Firewall Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_CDNWEBAPPLICATIONFIREWALLPOLICYRESULTS,
      label: 'Cdn Operationresults Cdnwebapplicationfirewallpolicyresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_CDNWEBAPPLICATIONFIREWALLMANAGEDRULESETS,
      label: 'Cdn  Cdn Web Application Firewall Managed Rule Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_AFDENDPOINTS,
      label: 'Cdn Profiles Afdendpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_AFDENDPOINTS_ROUTES,
      label: 'Cdn Profiles Afdendpoints Routes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_CUSTOMDOMAINS,
      label: 'Cdn Profiles Customdomains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_ORIGINGROUPS,
      label: 'Cdn Profiles Origingroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_ORIGINGROUPS_ORIGINS,
      label: 'Cdn Profiles Origingroups Origins',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_RULESETS,
      label: 'Cdn Profiles Rulesets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_RULESETS_RULES,
      label: 'Cdn Profiles Rulesets Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_SECRETS,
      label: 'Cdn Profiles Secrets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_VALIDATESECRET,
      label: 'Cdn Validate Secret',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_KEYGROUPS,
      label: 'Cdn Profiles Keygroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_SECURITYPOLICIES,
      label: 'Cdn Profiles Securitypolicies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_AFDENDPOINTRESULTS,
      label: 'Cdn Operationresults Profileresults Afdendpointresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_AFDENDPOINTRESULTS_ROUTERESULTS,
      label:
        'Cdn Operationresults Profileresults Afdendpointresults Routeresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_CUSTOMDOMAINRESULTS,
      label: 'Cdn Operationresults Profileresults Customdomainresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_ORIGINGROUPRESULTS,
      label: 'Cdn Operationresults Profileresults Origingroupresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_ORIGINGROUPRESULTS_ORIGINRESULTS,
      label:
        'Cdn Operationresults Profileresults Origingroupresults Originresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_RULESETRESULTS,
      label: 'Cdn Operationresults Profileresults Rulesetresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_RULESETRESULTS_RULERESULTS,
      label: 'Cdn Operationresults Profileresults Rulesetresults Ruleresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_SECRETRESULTS,
      label: 'Cdn Operationresults Profileresults Secretresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_SECURITYPOLICYRESULTS,
      label: 'Cdn Operationresults Profileresults Securitypolicyresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_POLICIES,
      label: 'Cdn Profiles Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_PROFILES_NETWORKPOLICIES,
      label: 'Cdn Profiles Networkpolicies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CDN_OPERATIONRESULTS_PROFILERESULTS_POLICYRESULTS,
      label: 'Cdn Operationresults Profileresults Policyresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CERTIFICATEREGISTRATION_CERTIFICATEORDERS,
      label: 'CertificateRegistration Certificate Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CERTIFICATEREGISTRATION_CERTIFICATEORDERS_CERTIFICATES,
      label: 'CertificateRegistration Certificate Orders Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CERTIFICATEREGISTRATION_VALIDATECERTIFICATEREGISTRATIONINFORMATION,
      label:
        'CertificateRegistration Validate Certificate Registration Information',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CERTIFICATEREGISTRATION_OPERATIONS,
      label: 'CertificateRegistration Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_OPERATIONS,
      label: 'Chaos Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_TARGETS,
      label: 'Chaos Targets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_LOCATIONS,
      label: 'Chaos Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_LOCATIONS_TARGETTYPES,
      label: 'Chaos Locations Target Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_EXPERIMENTS,
      label: 'Chaos Experiments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_LOCATIONS_OPERATIONSTATUSES,
      label: 'Chaos Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_LOCATIONS_OPERATIONRESULTS,
      label: 'Chaos Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CHAOS_PRIVATEACCESSES,
      label: 'Chaos Private Accesses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES,
      label: 'ClassicCompute Domain Names',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES_INTERNALLOADBALANCERS,
      label: 'ClassicCompute Domain Names Internal Load Balancers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_CHECKDOMAINNAMEAVAILABILITY,
      label: 'ClassicCompute Check Domain Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES_SLOTS,
      label: 'ClassicCompute Domain Names Slots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES_SLOTS_ROLES,
      label: 'ClassicCompute Domain Names Slots Roles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES_SLOTS_ROLES_METRICDEFINITIONS,
      label: 'ClassicCompute Domain Names Slots Roles Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES_SLOTS_ROLES_METRICS,
      label: 'ClassicCompute Domain Names Slots Roles Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_VIRTUALMACHINES,
      label: 'ClassicCompute Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_CAPABILITIES,
      label: 'ClassicCompute Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES_CAPABILITIES,
      label: 'ClassicCompute Domain Names Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_DOMAINNAMES_SERVICECERTIFICATES,
      label: 'ClassicCompute Domain Names Service Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_QUOTAS,
      label: 'ClassicCompute Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_VIRTUALMACHINES_DIAGNOSTICSETTINGS,
      label: 'ClassicCompute Virtual Machines Diagnostic Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_VIRTUALMACHINES_METRICDEFINITIONS,
      label: 'ClassicCompute Virtual Machines Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_VIRTUALMACHINES_METRICS,
      label: 'ClassicCompute Virtual Machines Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_OPERATIONS,
      label: 'ClassicCompute Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_RESOURCETYPES,
      label: 'ClassicCompute Resource Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_MOVESUBSCRIPTIONRESOURCES,
      label: 'ClassicCompute Move Subscription Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_VALIDATESUBSCRIPTIONMOVEAVAILABILITY,
      label: 'ClassicCompute Validate Subscription Move Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_OPERATIONSTATUSES,
      label: 'ClassicCompute Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_OPERATINGSYSTEMS,
      label: 'ClassicCompute Operating Systems',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICCOMPUTE_OPERATINGSYSTEMFAMILIES,
      label: 'ClassicCompute Operating System Families',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICINFRASTRUCTUREMIGRATE_CLASSICINFRASTRUCTURERESOURCES,
      label: 'ClassicInfrastructureMigrate Classic Infrastructure Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_VIRTUALNETWORKS,
      label: 'ClassicNetwork Virtual Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_VIRTUALNETWORKS_VIRTUALNETWORKPEERINGS,
      label: 'ClassicNetwork Virtual Networks Virtual Network Peerings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_VIRTUALNETWORKS_REMOTEVIRTUALNETWORKPEERINGPROXIES,
      label:
        'ClassicNetwork Virtual Networks Remote Virtual Network Peering Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_RESERVEDIPS,
      label: 'ClassicNetwork Reserved Ips',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_QUOTAS,
      label: 'ClassicNetwork Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_GATEWAYSUPPORTEDDEVICES,
      label: 'ClassicNetwork Gateway Supported Devices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_OPERATIONS,
      label: 'ClassicNetwork Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_NETWORKSECURITYGROUPS,
      label: 'ClassicNetwork Network Security Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_CAPABILITIES,
      label: 'ClassicNetwork Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_EXPRESSROUTECROSSCONNECTIONS,
      label: 'ClassicNetwork Express Route Cross Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICNETWORK_EXPRESSROUTECROSSCONNECTIONS_PEERINGS,
      label: 'ClassicNetwork Express Route Cross Connections Peerings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS,
      label: 'ClassicStorage Storage Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_QUOTAS,
      label: 'ClassicStorage Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_CHECKSTORAGEACCOUNTAVAILABILITY,
      label: 'ClassicStorage Check Storage Account Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_SERVICES,
      label: 'ClassicStorage Storage Accounts Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_SERVICES_DIAGNOSTICSETTINGS,
      label: 'ClassicStorage Storage Accounts Services Diagnostic Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_SERVICES_METRICDEFINITIONS,
      label: 'ClassicStorage Storage Accounts Services Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_SERVICES_METRICS,
      label: 'ClassicStorage Storage Accounts Services Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_METRICDEFINITIONS,
      label: 'ClassicStorage Storage Accounts Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_METRICS,
      label: 'ClassicStorage Storage Accounts Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_CAPABILITIES,
      label: 'ClassicStorage Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_BLOBSERVICES,
      label: 'ClassicStorage Storage Accounts Blob Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_TABLESERVICES,
      label: 'ClassicStorage Storage Accounts Table Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_FILESERVICES,
      label: 'ClassicStorage Storage Accounts File Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_QUEUESERVICES,
      label: 'ClassicStorage Storage Accounts Queue Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_DISKS,
      label: 'ClassicStorage Disks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_IMAGES,
      label: 'ClassicStorage Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_VMIMAGES,
      label: 'ClassicStorage Vm Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_STORAGEACCOUNTS_VMIMAGES,
      label: 'ClassicStorage Storage Accounts Vm Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_PUBLICIMAGES,
      label: 'ClassicStorage Public Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_OSIMAGES,
      label: 'ClassicStorage Os Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_OSPLATFORMIMAGES,
      label: 'ClassicStorage Os Platform Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSTORAGE_OPERATIONS,
      label: 'ClassicStorage Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLASSICSUBSCRIPTION_OPERATIONS,
      label: 'ClassicSubscription Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLEANROOM_LOCATIONS,
      label: 'CleanRoom  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLEANROOM_OPERATIONS,
      label: 'CleanRoom  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLEANROOM_LOCATIONS_OPERATIONSTATUSES,
      label: 'CleanRoom  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDHEALTH_LOCATIONS,
      label: 'CloudHealth  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDHEALTH_LOCATIONS_OPERATIONSTATUSES,
      label: 'CloudHealth  Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDHEALTH_OPERATIONS,
      label: 'CloudHealth  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDTEST_ACCOUNTS,
      label: 'CloudTest Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDTEST_POOLS,
      label: 'CloudTest Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDTEST_HOSTEDPOOLS,
      label: 'CloudTest Hostedpools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDTEST_IMAGES,
      label: 'CloudTest Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDTEST_OPERATIONS,
      label: 'CloudTest Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDTEST_LOCATIONS,
      label: 'CloudTest Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CLOUDTEST_LOCATIONS_OPERATIONS,
      label: 'CloudTest Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CODESIGNING_LOCATIONS,
      label: 'CodeSigning  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CODESIGNING_LOCATIONS_OPERATIONSTATUSES,
      label: 'CodeSigning  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CODESIGNING_OPERATIONS,
      label: 'CodeSigning  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CODESIGNING_CHECKNAMEAVAILABILITY,
      label: 'CodeSigning Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESEARCH_LOCATIONS,
      label: 'CognitiveSearch Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESEARCH_OPERATIONS,
      label: 'CognitiveSearch Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_ACCOUNTS,
      label: 'CognitiveServices Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_OPERATIONS,
      label: 'CognitiveServices Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_OPERATIONRESULTS,
      label: 'CognitiveServices Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS,
      label: 'CognitiveServices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'CognitiveServices Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_CHECKSKUAVAILABILITY,
      label: 'CognitiveServices Locations Check Sku Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_CHECKDOMAINAVAILABILITY,
      label: 'CognitiveServices Check Domain Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_ACCOUNTS_PRIVATELINKRESOURCES,
      label: 'CognitiveServices Accounts Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_ACCOUNTS_PRIVATEENDPOINTCONNECTIONS,
      label: 'CognitiveServices Accounts Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_ACCOUNTS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'CognitiveServices Accounts Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_DELETEDACCOUNTS,
      label: 'CognitiveServices Deleted Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_RESOURCEGROUPS,
      label: 'CognitiveServices Locations Resource Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_RESOURCEGROUPS_DELETEDACCOUNTS,
      label: 'CognitiveServices Locations Resource Groups Deleted Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_COMMITMENTTIERS,
      label: 'CognitiveServices Locations Commitment Tiers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_MODELS,
      label: 'CognitiveServices Locations Models',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_USAGES,
      label: 'CognitiveServices Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_RAICONTENTFILTERS,
      label: 'CognitiveServices Locations Rai Content Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'CognitiveServices Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_ACCOUNTS_NETWORKSECURITYPERIMETERASSOCIATIONPROXIES,
      label:
        'CognitiveServices Accounts Network Security Perimeter Association Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_COMMITMENTPLANS,
      label: 'CognitiveServices Commitment Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_ATTESTATIONS,
      label: 'CognitiveServices Attestations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COGNITIVESERVICES_ATTESTATIONDEFINITIONS,
      label: 'CognitiveServices Attestation Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMERCE_USAGEAGGREGATES,
      label: 'Commerce  Usage Aggregates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMERCE_RATECARD,
      label: 'Commerce  Rate Card',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMERCE_OPERATIONS,
      label: 'Commerce Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_LOCATIONS,
      label: 'Communication  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_COMMUNICATIONSERVICES,
      label: 'Communication  Communication Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_COMMUNICATIONSERVICES_EVENTGRIDFILTERS,
      label: 'Communication  Communication Services Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_OPERATIONS,
      label: 'Communication Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_REGISTEREDSUBSCRIPTIONS,
      label: 'Communication Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_LOCATIONS_OPERATIONSTATUSES,
      label: 'Communication Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_CHECKNAMEAVAILABILITY,
      label: 'Communication  Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_EMAILSERVICES,
      label: 'Communication  Email Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_EMAILSERVICES_DOMAINS,
      label: 'Communication  Email Services  Domains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNICATION_EMAILSERVICES_DOMAINS_SENDERUSERNAMES,
      label: 'Communication  Email Services  Domains  Sender Usernames',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNITY_COMMUNITYTRAININGS,
      label: 'Community Community Trainings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNITY_OPERATIONS,
      label: 'Community  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNITY_LOCATIONS,
      label: 'Community  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COMMUNITY_LOCATIONS_OPERATIONSTATUSES,
      label: 'Community  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFIDENTIALLEDGER_LOCATIONS,
      label: 'ConfidentialLedger  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFIDENTIALLEDGER_LEDGERS,
      label: 'ConfidentialLedger  Ledgers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFIDENTIALLEDGER_CHECKNAMEAVAILABILITY,
      label: 'ConfidentialLedger Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFIDENTIALLEDGER_LOCATIONS_OPERATIONS,
      label: 'ConfidentialLedger  Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFIDENTIALLEDGER_LOCATIONS_OPERATIONSTATUSES,
      label: 'ConfidentialLedger  Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFIDENTIALLEDGER_MANAGEDCCFS,
      label: 'ConfidentialLedger  Managed C C Fs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFIDENTIALLEDGER_OPERATIONS,
      label: 'ConfidentialLedger Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_OPERATIONS,
      label: 'Confluent Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_LOCATIONS,
      label: 'Confluent Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_LOCATIONS_OPERATIONSTATUSES,
      label: 'Confluent Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_ORGANIZATIONS,
      label: 'Confluent Organizations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_CHECKNAMEAVAILABILITY,
      label: 'Confluent Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_AGREEMENTS,
      label: 'Confluent Agreements',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_VALIDATIONS,
      label: 'Confluent Validations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_ORGANIZATIONS_ACCESS,
      label: 'Confluent Organizations Access',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONFLUENT_ORGANIZATIONS_ACCESS_DELETEROLEBINDING,
      label: 'Confluent Organizations Access Delete Role Binding',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_CACHENODES,
      label: 'ConnectedCache Cache Nodes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_ENTERPRISECUSTOMERS,
      label: 'ConnectedCache Enterprise Customers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_OPERATIONS,
      label: 'ConnectedCache  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_LOCATIONS,
      label: 'ConnectedCache Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_LOCATIONS_OPERATIONSTATUSES,
      label: 'ConnectedCache Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_ISPCUSTOMERS,
      label: 'ConnectedCache Isp Customers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_ISPCUSTOMERS_ISPCACHENODES,
      label: 'ConnectedCache Isp Customers Isp Cache Nodes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_ENTERPRISEMCCCUSTOMERS,
      label: 'ConnectedCache Enterprise Mcc Customers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_ENTERPRISEMCCCUSTOMERS_ENTERPRISEMCCCACHENODES,
      label:
        'ConnectedCache Enterprise Mcc Customers Enterprise Mcc Cache Nodes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCACHE_REGISTEREDSUBSCRIPTIONS,
      label: 'ConnectedCache Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCREDENTIALS_LOCATIONS,
      label: 'ConnectedCredentials Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCREDENTIALS_LOCATIONS_OPERATIONSTATUSES,
      label: 'ConnectedCredentials Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCREDENTIALS_CREDENTIALS,
      label: 'ConnectedCredentials Credentials',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDCREDENTIALS_OPERATIONS,
      label: 'ConnectedCredentials Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDOPENSTACK_OPERATIONS,
      label: 'connectedopenstack Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDOPENSTACK_LOCATIONS,
      label: 'connectedopenstack Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDOPENSTACK_LOCATIONS_OPERATIONSTATUSES,
      label: 'connectedopenstack Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVEHICLE_LOCATIONS,
      label: 'ConnectedVehicle Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVEHICLE_OPERATIONS,
      label: 'ConnectedVehicle Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVEHICLE_LOCATIONS_OPERATIONSTATUSES,
      label: 'ConnectedVehicle  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVEHICLE_CHECKNAMEAVAILABILITY,
      label: 'ConnectedVehicle Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVEHICLE_REGISTEREDSUBSCRIPTIONS,
      label: 'ConnectedVehicle Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_LOCATIONS,
      label: 'ConnectedVMwarevSphere Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_LOCATIONS_OPERATIONSTATUSES,
      label: 'ConnectedVMwarevSphere Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VCENTERS,
      label: 'ConnectedVMwarevSphere  V Centers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_RESOURCEPOOLS,
      label: 'ConnectedVMwarevSphere Resourcepools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VIRTUALNETWORKS,
      label: 'ConnectedVMwarevSphere Virtualnetworks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VIRTUALMACHINETEMPLATES,
      label: 'ConnectedVMwarevSphere Virtualmachinetemplates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_OPERATIONS,
      label: 'ConnectedVMwarevSphere Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VIRTUALMACHINES,
      label: 'ConnectedVMwarevSphere Virtualmachines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VCENTERS_INVENTORYITEMS,
      label: 'ConnectedVMwarevSphere Vcenters Inventoryitems',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VIRTUALMACHINES_HYBRIDIDENTITYMETADATA,
      label: 'ConnectedVMwarevSphere Virtualmachines Hybrididentitymetadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VIRTUALMACHINES_EXTENSIONS,
      label: 'ConnectedVMwarevSphere Virtualmachines Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VIRTUALMACHINES_GUESTAGENTS,
      label: 'ConnectedVMwarevSphere Virtualmachines Guestagents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_CLUSTERS,
      label: 'ConnectedVMwarevSphere Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_DATASTORES,
      label: 'ConnectedVMwarevSphere Datastores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_HOSTS,
      label: 'ConnectedVMwarevSphere Hosts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONNECTEDVMWAREVSPHERE_VIRTUALMACHINEINSTANCES,
      label: 'ConnectedVMwarevSphere Virtualmachineinstances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_FORECASTS,
      label: 'Consumption  Forecasts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_AGGREGATEDCOST,
      label: 'Consumption  Aggregated Cost',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_TENANTS,
      label: 'Consumption Tenants',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_RESERVATIONRECOMMENDATIONS,
      label: 'Consumption  Reservation Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_RESERVATIONRECOMMENDATIONDETAILS,
      label: 'Consumption  Reservation Recommendation Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_RESERVATIONSUMMARIES,
      label: 'Consumption  Reservation Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_RESERVATIONTRANSACTIONS,
      label: 'Consumption  Reservation Transactions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_BALANCES,
      label: 'Consumption  Balances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_MARKETPLACES,
      label: 'Consumption  Marketplaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_PRICESHEETS,
      label: 'Consumption  Pricesheets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_RESERVATIONDETAILS,
      label: 'Consumption  Reservation Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_BUDGETS,
      label: 'Consumption  Budgets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_COSTTAGS,
      label: 'Consumption  Cost Tags',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_TAGS,
      label: 'Consumption  Tags',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_TERMS,
      label: 'Consumption  Terms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_USAGEDETAILS,
      label: 'Consumption  Usage Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_CHARGES,
      label: 'Consumption  Charges',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_CREDITS,
      label: 'Consumption Credits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_EVENTS,
      label: 'Consumption Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_LOTS,
      label: 'Consumption Lots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_PRODUCTS,
      label: 'Consumption Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_OPERATIONSTATUS,
      label: 'Consumption  Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_OPERATIONRESULTS,
      label: 'Consumption  Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONSUMPTION_OPERATIONS,
      label: 'Consumption  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_CONTAINERGROUPS,
      label: 'ContainerInstance Container Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_SERVICEASSOCIATIONLINKS,
      label: 'ContainerInstance Service Association Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS,
      label: 'ContainerInstance Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS_CAPABILITIES,
      label: 'ContainerInstance Locations Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS_USAGES,
      label: 'ContainerInstance Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS_OPERATIONS,
      label: 'ContainerInstance Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS_OPERATIONRESULTS,
      label: 'ContainerInstance Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_OPERATIONS,
      label: 'ContainerInstance Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS_CACHEDIMAGES,
      label: 'ContainerInstance Locations Cached Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS_VALIDATEDELETEVIRTUALNETWORKORSUBNETS,
      label:
        'ContainerInstance Locations Validate Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERINSTANCE_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'ContainerInstance Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES,
      label: 'ContainerRegistry Registries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_CACHERULES,
      label: 'ContainerRegistry Registries Cache Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_CREDENTIALSETS,
      label: 'ContainerRegistry Registries Credential Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_CONNECTEDREGISTRIES,
      label: 'ContainerRegistry Registries Connected Registries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_CONNECTEDREGISTRIES_DEACTIVATE,
      label: 'ContainerRegistry Registries Connected Registries Deactivate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_SCOPEMAPS,
      label: 'ContainerRegistry Registries Scope Maps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_TOKENS,
      label: 'ContainerRegistry Registries Tokens',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_GENERATECREDENTIALS,
      label: 'ContainerRegistry Registries Generate Credentials',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_PRIVATEENDPOINTCONNECTIONS,
      label: 'ContainerRegistry Registries Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'ContainerRegistry Registries Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_PRIVATEENDPOINTCONNECTIONPROXIES_VALIDATE,
      label:
        'ContainerRegistry Registries Private Endpoint Connection Proxies Validate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_PRIVATELINKRESOURCES,
      label: 'ContainerRegistry Registries Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_IMPORTIMAGE,
      label: 'ContainerRegistry Registries Import Image',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_EXPORTPIPELINES,
      label: 'ContainerRegistry Registries Export Pipelines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_IMPORTPIPELINES,
      label: 'ContainerRegistry Registries Import Pipelines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_PIPELINERUNS,
      label: 'ContainerRegistry Registries Pipeline Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_LISTBUILDSOURCEUPLOADURL,
      label: 'ContainerRegistry Registries List Build Source Upload Url',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_SCHEDULERUN,
      label: 'ContainerRegistry Registries Schedule Run',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_RUNS,
      label: 'ContainerRegistry Registries Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_TASKRUNS,
      label: 'ContainerRegistry Registries Task Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_TASKRUNS_LISTDETAILS,
      label: 'ContainerRegistry Registries Task Runs List Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_AGENTPOOLS,
      label: 'ContainerRegistry Registries Agent Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_AGENTPOOLSOPERATIONRESULTS,
      label: 'ContainerRegistry Registries Agent Pools Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_AGENTPOOLS_LISTQUEUESTATUS,
      label: 'ContainerRegistry Registries Agent Pools List Queue Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_RUNS_LISTLOGSASURL,
      label: 'ContainerRegistry Registries Runs List Log Sas Url',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_RUNS_CANCEL,
      label: 'ContainerRegistry Registries Runs Cancel',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_TASKS,
      label: 'ContainerRegistry Registries Tasks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_TASKS_LISTDETAILS,
      label: 'ContainerRegistry Registries Tasks List Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_REPLICATIONS,
      label: 'ContainerRegistry Registries Replications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_WEBHOOKS,
      label: 'ContainerRegistry Registries Webhooks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_WEBHOOKS_PING,
      label: 'ContainerRegistry Registries Webhooks Ping',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_WEBHOOKS_GETCALLBACKCONFIG,
      label: 'ContainerRegistry Registries Webhooks Get Callback Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_WEBHOOKS_LISTEVENTS,
      label: 'ContainerRegistry Registries Webhooks List Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_LOCATIONS_OPERATIONRESULTS,
      label: 'ContainerRegistry Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'ContainerRegistry Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_LISTCREDENTIALS,
      label: 'ContainerRegistry Registries List Credentials',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_REGENERATECREDENTIAL,
      label: 'ContainerRegistry Registries Regenerate Credential',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_LISTUSAGES,
      label: 'ContainerRegistry Registries List Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_LISTPOLICIES,
      label: 'ContainerRegistry Registries List Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_UPDATEPOLICIES,
      label: 'ContainerRegistry Registries Update Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_REGISTRIES_EVENTGRIDFILTERS,
      label: 'ContainerRegistry Registries Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_CHECKNAMEAVAILABILITY,
      label: 'ContainerRegistry Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_OPERATIONS,
      label: 'ContainerRegistry Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERREGISTRY_LOCATIONS,
      label: 'ContainerRegistry Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSTORAGE_POOLS,
      label: 'ContainerStorage Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSTORAGE_POOLS_VOLUMES,
      label: 'ContainerStorage Pools Volumes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSTORAGE_POOLS_SNAPSHOTS,
      label: 'ContainerStorage Pools Snapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSTORAGE_OPERATIONS,
      label: 'ContainerStorage Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSTORAGE_LOCATIONS_ASYNCOPERATIONS,
      label: 'ContainerStorage Locations Asyncoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CONTAINERSTORAGE_LOCATIONS,
      label: 'ContainerStorage Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_CONNECTORS,
      label: 'CostManagement  Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_CLOUDCONNECTORS,
      label: 'CostManagement  Cloud Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_CHECKCONNECTORELIGIBILITY,
      label: 'CostManagement  Check Connector Eligibility',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALBILLINGACCOUNTS,
      label: 'CostManagement  External Billing Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALBILLINGACCOUNTS_DIMENSIONS,
      label: 'CostManagement  External Billing Accounts  Dimensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALBILLINGACCOUNTS_QUERY,
      label: 'CostManagement  External Billing Accounts  Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALSUBSCRIPTIONS_DIMENSIONS,
      label: 'CostManagement  External Subscriptions  Dimensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALSUBSCRIPTIONS_QUERY,
      label: 'CostManagement  External Subscriptions  Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALSUBSCRIPTIONS,
      label: 'CostManagement  External Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_FORECAST,
      label: 'CostManagement  Forecast',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALSUBSCRIPTIONS_FORECAST,
      label: 'CostManagement  External Subscriptions  Forecast',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALBILLINGACCOUNTS_FORECAST,
      label: 'CostManagement  External Billing Accounts  Forecast',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_SETTINGS,
      label: 'CostManagement  Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_OPERATIONS,
      label: 'CostManagement Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_REGISTER,
      label: 'CostManagement Register',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_QUERY,
      label: 'CostManagement  Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_DIMENSIONS,
      label: 'CostManagement  Dimensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_BUDGETS,
      label: 'CostManagement  Budgets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALSUBSCRIPTIONS_ALERTS,
      label: 'CostManagement  External Subscriptions  Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXTERNALBILLINGACCOUNTS_ALERTS,
      label: 'CostManagement  External Billing Accounts  Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_ALERTS,
      label: 'CostManagement  Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_SHOWBACKRULES,
      label: 'CostManagement Showback Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_COSTALLOCATIONRULES,
      label: 'CostManagement Cost Allocation Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_EXPORTS,
      label: 'CostManagement  Exports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_REPORTS,
      label: 'CostManagement  Reports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_REPORTCONFIGS,
      label: 'CostManagement  Reportconfigs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_BILLINGACCOUNTS,
      label: 'CostManagement  Billing Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_DEPARTMENTS,
      label: 'CostManagement  Departments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_ENROLLMENTACCOUNTS,
      label: 'CostManagement  Enrollment Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_VIEWS,
      label: 'CostManagement  Views',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_PUBLISH,
      label: 'CostManagement  Publish',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_SCHEDULEDACTIONS,
      label: 'CostManagement  Scheduled Actions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_CHECKNAMEAVAILABILITY,
      label: 'CostManagement  Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_BENEFITUTILIZATIONSUMMARIES,
      label: 'CostManagement  Benefit Utilization Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_BENEFITRECOMMENDATIONS,
      label: 'CostManagement  Benefit Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_INSIGHTS,
      label: 'CostManagement  Insights',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_FETCHPRICES,
      label: 'CostManagement Fetch Prices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_FETCHMICROSOFTPRICES,
      label: 'CostManagement Fetch Prices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_FETCHMARKETPLACEPRICES,
      label: 'CostManagement Fetch Marketplace Prices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_CALCULATEPRICE,
      label: 'CostManagement Calculate Price',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_CALCULATECOST,
      label: 'CostManagement  Calculate Cost',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_GENERATEBENEFITUTILIZATIONSUMMARIESREPORT,
      label: 'CostManagement  Generate Benefit Utilization Summaries Report',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_BENEFITUTILIZATIONSUMMARIESOPERATIONRESULTS,
      label: 'CostManagement  Benefit Utilization Summaries Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_GENERATERESERVATIONDETAILSREPORT,
      label: 'CostManagement  Generate Reservation Details Report',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_RESERVATIONDETAILSOPERATIONRESULTS,
      label: 'CostManagement  Reservation Details Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_GENERATEDETAILEDCOSTREPORT,
      label: 'CostManagement  Generate Detailed Cost Report',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_GENERATECOSTDETAILSREPORT,
      label: 'CostManagement  Generate Cost Details Report',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_COSTDETAILSOPERATIONRESULTS,
      label: 'CostManagement  Cost Details Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_OPERATIONSTATUS,
      label: 'CostManagement  Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_OPERATIONRESULTS,
      label: 'CostManagement  Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_PRICESHEETS,
      label: 'CostManagement  Pricesheets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_MARKUPRULES,
      label: 'CostManagement  Markup Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_STARTCONVERSATION,
      label: 'CostManagement  Start Conversation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENT_SENDMESSAGE,
      label: 'CostManagement  Send Message',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_COSTMANAGEMENTEXPORTS_OPERATIONS,
      label: 'CostManagementExports  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMERLOCKBOX_OPERATIONS,
      label: 'CustomerLockbox Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMERLOCKBOX_TENANTOPTEDIN,
      label: 'CustomerLockbox  Tenant Opted In',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMERLOCKBOX_ENABLELOCKBOX,
      label: 'CustomerLockbox  Enable Lockbox',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMERLOCKBOX_DISABLELOCKBOX,
      label: 'CustomerLockbox  Disable Lockbox',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMERLOCKBOX_REQUESTS,
      label: 'CustomerLockbox Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_RESOURCEPROVIDERS,
      label: 'CustomProviders Resource Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_RESOURCEPROVIDERS_OPERATIONRESULTS,
      label: 'CustomProviders Resource Providers Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_RESOURCEPROVIDERS_OPERATIONSTATUSES,
      label: 'CustomProviders Resource Providers Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_ASSOCIATIONS,
      label: 'CustomProviders Associations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_OPERATIONS,
      label: 'CustomProviders Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_LOCATIONS,
      label: 'CustomProviders Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_LOCATIONS_OPERATIONSTATUSES,
      label: 'CustomProviders Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_CUSTOMPROVIDERS_LOCATIONS_OPERATIONRESULTS,
      label: 'CustomProviders Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_D365CUSTOMERINSIGHTS_INSTANCES,
      label: 'D365CustomerInsights Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_D365CUSTOMERINSIGHTS_OPERATIONS,
      label: 'D365CustomerInsights Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_LOCATIONS,
      label: 'Dashboard Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_CHECKNAMEAVAILABILITY,
      label: 'Dashboard Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_LOCATIONS_OPERATIONSTATUSES,
      label: 'Dashboard Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_GRAFANA,
      label: 'Dashboard Grafana',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_OPERATIONS,
      label: 'Dashboard Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_GRAFANA_PRIVATEENDPOINTCONNECTIONS,
      label: 'Dashboard Grafana Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_GRAFANA_PRIVATELINKRESOURCES,
      label: 'Dashboard Grafana Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Dashboard Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DASHBOARD_GRAFANA_MANAGEDPRIVATEENDPOINTS,
      label: 'Dashboard Grafana Managed Private Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABASEWATCHER_LOCATIONS,
      label: 'DatabaseWatcher Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABASEWATCHER_OPERATIONS,
      label: 'DatabaseWatcher Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_JOBS,
      label: 'DataBox Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_LOCATIONS,
      label: 'DataBox Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_LOCATIONS_VALIDATEADDRESS,
      label: 'DataBox Locations Validate Address',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DataBox Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_LOCATIONS_OPERATIONRESULTS,
      label: 'DataBox Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_OPERATIONS,
      label: 'DataBox Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_LOCATIONS_AVAILABLESKUS,
      label: 'DataBox Locations Available Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_LOCATIONS_VALIDATEINPUTS,
      label: 'DataBox Locations Validate Inputs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_LOCATIONS_REGIONCONFIGURATION,
      label: 'DataBox Locations Region Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOX_JOBS_EVENTGRIDFILTERS,
      label: 'DataBox Jobs Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOXEDGE_DATABOXEDGEDEVICES,
      label: 'DataBoxEdge  Data Box Edge Devices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOXEDGE_DATABOXEDGEDEVICES_CHECKNAMEAVAILABILITY,
      label: 'DataBoxEdge  Data Box Edge Devices Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOXEDGE_OPERATIONS,
      label: 'DataBoxEdge Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABOXEDGE_AVAILABLESKUS,
      label: 'DataBoxEdge Available Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_WORKSPACES,
      label: 'Databricks Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_ACCESSCONNECTORS,
      label: 'Databricks Access Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_WORKSPACES_VIRTUALNETWORKPEERINGS,
      label: 'Databricks Workspaces Virtual Network Peerings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_WORKSPACES_DBWORKSPACES,
      label: 'Databricks Workspaces Db Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_OPERATIONS,
      label: 'Databricks Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_LOCATIONS,
      label: 'Databricks Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_LOCATIONS_OPERATIONSTATUSES,
      label: 'Databricks Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATABRICKS_LOCATIONS_GETNETWORKPOLICIES,
      label: 'Databricks Locations Get Network Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATACATALOG_CATALOGS,
      label: 'DataCatalog Catalogs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATACATALOG_CHECKNAMEAVAILABILITY,
      label: 'DataCatalog Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATACATALOG_OPERATIONS,
      label: 'DataCatalog Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATACATALOG_LOCATIONS,
      label: 'DataCatalog Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATACATALOG_LOCATIONS_JOBS,
      label: 'DataCatalog Locations Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_REGISTEREDSUBSCRIPTIONS,
      label: 'Datadog Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_LOCATIONS,
      label: 'Datadog Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_LOCATIONS_OPERATIONSTATUSES,
      label: 'Datadog Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_OPERATIONS,
      label: 'Datadog Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS,
      label: 'Datadog Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_TAGRULES,
      label: 'Datadog Monitors Tag Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_LISTMONITOREDRESOURCES,
      label: 'Datadog Monitors List Monitored Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_LISTAPIKEYS,
      label: 'Datadog Monitors List Api Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_GETDEFAULTKEY,
      label: 'Datadog Monitors Get Default Key',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_SETDEFAULTKEY,
      label: 'Datadog Monitors Set Default Key',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_SINGLESIGNONCONFIGURATIONS,
      label: 'Datadog Monitors Single Sign On Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_LISTHOSTS,
      label: 'Datadog Monitors List Hosts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_LISTLINKEDRESOURCES,
      label: 'Datadog Monitors List Linked Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_REFRESHSETPASSWORDLINK,
      label: 'Datadog Monitors Refresh Set Password Link',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_AGREEMENTS,
      label: 'Datadog Agreements',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_MONITORS_MONITOREDSUBSCRIPTIONS,
      label: 'Datadog Monitors Monitored Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATADOG_SUBSCRIPTIONSTATUSES,
      label: 'Datadog Subscription Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_FACTORIES,
      label: 'DataFactory Factories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_FACTORIES_INTEGRATIONRUNTIMES,
      label: 'DataFactory Factories Integration Runtimes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_FACTORIES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'DataFactory Factories Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_CHECKNAMEAVAILABILITY,
      label: 'DataFactory  Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_OPERATIONS,
      label: 'DataFactory Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_LOCATIONS,
      label: 'DataFactory Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_LOCATIONS_CONFIGUREFACTORYREPO,
      label: 'DataFactory Locations Configure Factory Repo',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAFACTORY_LOCATIONS_GETFEATUREVALUE,
      label: 'DataFactory Locations Get Feature Value',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_ACCOUNTS,
      label: 'DataLakeAnalytics Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_ACCOUNTS_DATALAKESTOREACCOUNTS,
      label: 'DataLakeAnalytics Accounts Data Lake Store Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_ACCOUNTS_STORAGEACCOUNTS,
      label: 'DataLakeAnalytics Accounts Storage Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_ACCOUNTS_STORAGEACCOUNTS_CONTAINERS,
      label: 'DataLakeAnalytics Accounts Storage Accounts Containers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_ACCOUNTS_STORAGEACCOUNTS_CONTAINERS_LISTSASTOKENS,
      label:
        'DataLakeAnalytics Accounts Storage Accounts Containers List Sas Tokens',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_LOCATIONS,
      label: 'DataLakeAnalytics Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_LOCATIONS_OPERATIONRESULTS,
      label: 'DataLakeAnalytics Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DataLakeAnalytics Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_LOCATIONS_CAPABILITY,
      label: 'DataLakeAnalytics Locations Capability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_LOCATIONS_USAGES,
      label: 'DataLakeAnalytics Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKEANALYTICS_OPERATIONS,
      label: 'DataLakeAnalytics Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_ACCOUNTS,
      label: 'DataLakeStore Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_ACCOUNTS_FIREWALLRULES,
      label: 'DataLakeStore Accounts Firewall Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_ACCOUNTS_EVENTGRIDFILTERS,
      label: 'DataLakeStore Accounts Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_LOCATIONS,
      label: 'DataLakeStore Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_LOCATIONS_OPERATIONRESULTS,
      label: 'DataLakeStore Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DataLakeStore Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_LOCATIONS_CAPABILITY,
      label: 'DataLakeStore Locations Capability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_LOCATIONS_USAGES,
      label: 'DataLakeStore Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'DataLakeStore Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATALAKESTORE_OPERATIONS,
      label: 'DataLakeStore Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_LOCATIONS,
      label: 'DataMigration Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_SERVICES,
      label: 'DataMigration Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_SERVICES_PROJECTS,
      label: 'DataMigration Services Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_LOCATIONS_OPERATIONRESULTS,
      label: 'DataMigration Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_LOCATIONS_OPERATIONSTATUSES,
      label: 'DataMigration Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DataMigration Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_OPERATIONS,
      label: 'DataMigration Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_MIGRATIONSERVICES,
      label: 'DataMigration Migration Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_SQLMIGRATIONSERVICES,
      label: 'DataMigration  Sql Migration Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_DATABASEMIGRATIONS,
      label: 'DataMigration  Database Migrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_LOCATIONS_OPERATIONTYPES,
      label: 'DataMigration  Locations  Operation Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_LOCATIONS_MIGRATIONSERVICEOPERATIONRESULTS,
      label: 'DataMigration Locations Migration Service Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAMIGRATION_LOCATIONS_SQLMIGRATIONSERVICEOPERATIONRESULTS,
      label: 'DataMigration  Locations Sql Migration Service Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_BACKUPVAULTS,
      label: 'DataProtection  Backup Vaults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_RESOURCEGUARDS,
      label: 'DataProtection  Resource Guards',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_OPERATIONS,
      label: 'DataProtection Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS,
      label: 'DataProtection Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_OPERATIONRESULTS,
      label: 'DataProtection Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_OPERATIONSTATUS,
      label: 'DataProtection Locations Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DataProtection Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_CHECKFEATURESUPPORT,
      label: 'DataProtection Locations Check Feature Support',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_BACKUPINSTANCES,
      label: 'DataProtection Backup Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_FETCHSECONDARYRECOVERYPOINTS,
      label: 'DataProtection Locations Fetch Secondary Recovery Points',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_FETCHCROSSREGIONRESTOREJOBS,
      label: 'DataProtection Locations Fetch Cross Region Restore Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_FETCHCROSSREGIONRESTOREJOB,
      label: 'DataProtection Locations Fetch Cross Region Restore Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_VALIDATECROSSREGIONRESTORE,
      label: 'DataProtection Locations Validate Cross Region Restore',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAPROTECTION_LOCATIONS_CROSSREGIONRESTORE,
      label: 'DataProtection Locations Cross Region Restore',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAREPLICATION_REPLICATIONVAULTS,
      label: 'DataReplication Replication Vaults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAREPLICATION_REPLICATIONFABRICS,
      label: 'DataReplication Replication Fabrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATAREPLICATION_OPERATIONS,
      label: 'DataReplication Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS,
      label: 'DataShare Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARES,
      label: 'DataShare Accounts Shares',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARES_DATASETS,
      label: 'DataShare Accounts Shares Datasets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARES_SYNCHRONIZATIONSETTINGS,
      label: 'DataShare Accounts Shares Synchronization Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARES_INVITATIONS,
      label: 'DataShare Accounts Shares Invitations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARESUBSCRIPTIONS,
      label: 'DataShare Accounts Sharesubscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARES_PROVIDERSHARESUBSCRIPTIONS,
      label: 'DataShare Accounts Shares Providersharesubscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARESUBSCRIPTIONS_DATASETMAPPINGS,
      label: 'DataShare Accounts Sharesubscriptions Datasetmappings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARESUBSCRIPTIONS_TRIGGERS,
      label: 'DataShare Accounts Sharesubscriptions Triggers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_ACCOUNTS_SHARESUBSCRIPTIONS_CONSUMERSOURCEDATASETS,
      label: 'DataShare Accounts Sharesubscriptions Consumer Source Data Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_LISTINVITATIONS,
      label: 'DataShare Listinvitations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_LOCATIONS,
      label: 'DataShare Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_LOCATIONS_OPERATIONRESULTS,
      label: 'DataShare Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_LOCATIONS_REGISTEREMAIL,
      label: 'DataShare Locations Register Email',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_LOCATIONS_ACTIVATEEMAIL,
      label: 'DataShare Locations Activate Email',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_LOCATIONS_REJECTINVITATION,
      label: 'DataShare Locations Reject Invitation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_LOCATIONS_CONSUMERINVITATIONS,
      label: 'DataShare Locations Consumer Invitations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DATASHARE_OPERATIONS,
      label: 'DataShare Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_OPERATIONS,
      label: 'DBforMariaDB Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS,
      label: 'DBforMariaDB Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_RECOVERABLESERVERS,
      label: 'DBforMariaDB Servers Recoverable Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_VIRTUALNETWORKRULES,
      label: 'DBforMariaDB Servers Virtual Network Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_CHECKNAMEAVAILABILITY,
      label: 'DBforMariaDB Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS,
      label: 'DBforMariaDB Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_OPERATIONRESULTS,
      label: 'DBforMariaDB Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_AZUREASYNCOPERATION,
      label: 'DBforMariaDB Locations Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_PERFORMANCETIERS,
      label: 'DBforMariaDB Locations Performance Tiers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_SECURITYALERTPOLICIESAZUREASYNCOPERATION,
      label:
        'DBforMariaDB Locations Security Alert Policies Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYOPERATIONRESULTS,
      label:
        'DBforMariaDB Locations Private Endpoint Connection Proxy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYAZUREASYNCOPERATION,
      label:
        'DBforMariaDB Locations Private Endpoint Connection Proxy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_PRIVATEENDPOINTCONNECTIONOPERATIONRESULTS,
      label:
        'DBforMariaDB Locations Private Endpoint Connection Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_PRIVATEENDPOINTCONNECTIONAZUREASYNCOPERATION,
      label:
        'DBforMariaDB Locations Private Endpoint Connection Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_SECURITYALERTPOLICIESOPERATIONRESULTS,
      label: 'DBforMariaDB Locations Security Alert Policies Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_RECOMMENDEDACTIONSESSIONSAZUREASYNCOPERATION,
      label:
        'DBforMariaDB Locations Recommended Action Sessions Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_RECOMMENDEDACTIONSESSIONSOPERATIONRESULTS,
      label:
        'DBforMariaDB Locations Recommended Action Sessions Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_TOPQUERYSTATISTICS,
      label: 'DBforMariaDB Servers Top Query Statistics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_QUERYTEXTS,
      label: 'DBforMariaDB Servers Query Texts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_WAITSTATISTICS,
      label: 'DBforMariaDB Servers Wait Statistics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_RESETQUERYPERFORMANCEINSIGHTDATA,
      label: 'DBforMariaDB Servers Reset Query Performance Insight Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_ADVISORS,
      label: 'DBforMariaDB Servers Advisors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_PRIVATELINKRESOURCES,
      label: 'DBforMariaDB Servers Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_PRIVATEENDPOINTCONNECTIONS,
      label: 'DBforMariaDB Servers Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'DBforMariaDB Servers Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_KEYS,
      label: 'DBforMariaDB Servers Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_SERVERKEYAZUREASYNCOPERATION,
      label: 'DBforMariaDB Locations Server Key Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_LOCATIONS_SERVERKEYOPERATIONRESULTS,
      label: 'DBforMariaDB Locations Server Key Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_START,
      label: 'DBforMariaDB Servers Start',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMARIADB_SERVERS_STOP,
      label: 'DBforMariaDB Servers Stop',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_OPERATIONS,
      label: 'DBforMySQL Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS,
      label: 'DBforMySQL Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_FLEXIBLESERVERS,
      label: 'DBforMySQL Flexible Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_RECOVERABLESERVERS,
      label: 'DBforMySQL Servers Recoverable Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_VIRTUALNETWORKRULES,
      label: 'DBforMySQL Servers Virtual Network Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_CAPABILITIES,
      label: 'DBforMySQL Locations Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_CAPABILITYSETS,
      label: 'DBforMySQL Locations Capability Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DBforMySQL Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_CHECKNAMEAVAILABILITY,
      label: 'DBforMySQL Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_ASSESSFORMIGRATION,
      label: 'DBforMySQL Assess For Migration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_GETPRIVATEDNSZONESUFFIX,
      label: 'DBforMySQL Get Private Dns Zone Suffix',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_CHECKVIRTUALNETWORKSUBNETUSAGE,
      label: 'DBforMySQL Locations Check Virtual Network Subnet Usage',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_LISTMIGRATIONS,
      label: 'DBforMySQL Locations List Migrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_UPDATEMIGRATION,
      label: 'DBforMySQL Locations Update Migration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS,
      label: 'DBforMySQL Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_OPERATIONRESULTS,
      label: 'DBforMySQL Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_AZUREASYNCOPERATION,
      label: 'DBforMySQL Locations Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_ADMINISTRATOROPERATIONRESULTS,
      label: 'DBforMySQL Locations Administrator Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_ADMINISTRATORAZUREASYNCOPERATION,
      label: 'DBforMySQL Locations Administrator Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYOPERATIONRESULTS,
      label:
        'DBforMySQL Locations Private Endpoint Connection Proxy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYAZUREASYNCOPERATION,
      label:
        'DBforMySQL Locations Private Endpoint Connection Proxy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONOPERATIONRESULTS,
      label:
        'DBforMySQL Locations Private Endpoint Connection Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONAZUREASYNCOPERATION,
      label:
        'DBforMySQL Locations Private Endpoint Connection Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_PERFORMANCETIERS,
      label: 'DBforMySQL Locations Performance Tiers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_SECURITYALERTPOLICIESAZUREASYNCOPERATION,
      label:
        'DBforMySQL Locations Security Alert Policies Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_SECURITYALERTPOLICIESOPERATIONRESULTS,
      label: 'DBforMySQL Locations Security Alert Policies Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_RECOMMENDEDACTIONSESSIONSAZUREASYNCOPERATION,
      label:
        'DBforMySQL Locations Recommended Action Sessions Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_RECOMMENDEDACTIONSESSIONSOPERATIONRESULTS,
      label:
        'DBforMySQL Locations Recommended Action Sessions Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_TOPQUERYSTATISTICS,
      label: 'DBforMySQL Servers Top Query Statistics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_QUERYTEXTS,
      label: 'DBforMySQL Servers Query Texts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_WAITSTATISTICS,
      label: 'DBforMySQL Servers Wait Statistics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_RESETQUERYPERFORMANCEINSIGHTDATA,
      label: 'DBforMySQL Servers Reset Query Performance Insight Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_ADVISORS,
      label: 'DBforMySQL Servers Advisors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_PRIVATELINKRESOURCES,
      label: 'DBforMySQL Servers Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_PRIVATEENDPOINTCONNECTIONS,
      label: 'DBforMySQL Servers Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'DBforMySQL Servers Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_KEYS,
      label: 'DBforMySQL Servers Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_SERVERKEYAZUREASYNCOPERATION,
      label: 'DBforMySQL Locations Server Key Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_LOCATIONS_SERVERKEYOPERATIONRESULTS,
      label: 'DBforMySQL Locations Server Key Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORMYSQL_SERVERS_UPGRADE,
      label: 'DBforMySQL Servers Upgrade',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_OPERATIONS,
      label: 'DBforPostgreSQL Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS,
      label: 'DBforPostgreSQL Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERGROUPSV2,
      label: 'DBforPostgreSQL Server Groupsv2',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_FLEXIBLESERVERS,
      label: 'DBforPostgreSQL Flexible Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_CAPABILITIES,
      label: 'DBforPostgreSQL Locations Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DBforPostgreSQL Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_RECOVERABLESERVERS,
      label: 'DBforPostgreSQL Servers Recoverable Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_VIRTUALNETWORKRULES,
      label: 'DBforPostgreSQL Servers Virtual Network Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_CHECKNAMEAVAILABILITY,
      label: 'DBforPostgreSQL Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_AVAILABLEENGINEVERSIONS,
      label: 'DBforPostgreSQL Available Engine Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_GETPRIVATEDNSZONESUFFIX,
      label: 'DBforPostgreSQL Get Private Dns Zone Suffix',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS,
      label: 'DBforPostgreSQL Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_OPERATIONRESULTS,
      label: 'DBforPostgreSQL Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_AZUREASYNCOPERATION,
      label: 'DBforPostgreSQL Locations Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_ADMINISTRATOROPERATIONRESULTS,
      label: 'DBforPostgreSQL Locations Administrator Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_ADMINISTRATORAZUREASYNCOPERATION,
      label: 'DBforPostgreSQL Locations Administrator Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_CHECKVIRTUALNETWORKSUBNETUSAGE,
      label: 'DBforPostgreSQL Locations Check Virtual Network Subnet Usage',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYOPERATIONRESULTS,
      label:
        'DBforPostgreSQL Locations Private Endpoint Connection Proxy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYAZUREASYNCOPERATION,
      label:
        'DBforPostgreSQL Locations Private Endpoint Connection Proxy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONOPERATIONRESULTS,
      label:
        'DBforPostgreSQL Locations Private Endpoint Connection Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONAZUREASYNCOPERATION,
      label:
        'DBforPostgreSQL Locations Private Endpoint Connection Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_PERFORMANCETIERS,
      label: 'DBforPostgreSQL Locations Performance Tiers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_SECURITYALERTPOLICIESAZUREASYNCOPERATION,
      label:
        'DBforPostgreSQL Locations Security Alert Policies Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_SECURITYALERTPOLICIESOPERATIONRESULTS,
      label:
        'DBforPostgreSQL Locations Security Alert Policies Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_RECOMMENDEDACTIONSESSIONSAZUREASYNCOPERATION,
      label:
        'DBforPostgreSQL Locations Recommended Action Sessions Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_RECOMMENDEDACTIONSESSIONSOPERATIONRESULTS,
      label:
        'DBforPostgreSQL Locations Recommended Action Sessions Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_TOPQUERYSTATISTICS,
      label: 'DBforPostgreSQL Servers Top Query Statistics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_QUERYTEXTS,
      label: 'DBforPostgreSQL Servers Query Texts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_WAITSTATISTICS,
      label: 'DBforPostgreSQL Servers Wait Statistics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_RESETQUERYPERFORMANCEINSIGHTDATA,
      label: 'DBforPostgreSQL Servers Reset Query Performance Insight Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_ADVISORS,
      label: 'DBforPostgreSQL Servers Advisors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_PRIVATELINKRESOURCES,
      label: 'DBforPostgreSQL Servers Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_PRIVATEENDPOINTCONNECTIONS,
      label: 'DBforPostgreSQL Servers Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'DBforPostgreSQL Servers Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_SERVERS_KEYS,
      label: 'DBforPostgreSQL Servers Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_SERVERKEYAZUREASYNCOPERATION,
      label: 'DBforPostgreSQL Locations Server Key Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_SERVERKEYOPERATIONRESULTS,
      label: 'DBforPostgreSQL Locations Server Key Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DBFORPOSTGRESQL_LOCATIONS_GETCACHEDSERVERNAME,
      label: 'DBforPostgreSQL Locations Get Cached Server Name',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DELEGATEDNETWORK_OPERATIONS,
      label: 'DelegatedNetwork Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_ARTIFACTSOURCES,
      label: 'DeploymentManager Artifact Sources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_SERVICETOPOLOGIES,
      label: 'DeploymentManager Service Topologies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_SERVICETOPOLOGIES_SERVICES,
      label: 'DeploymentManager Service Topologies Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_SERVICETOPOLOGIES_SERVICES_SERVICEUNITS,
      label: 'DeploymentManager Service Topologies Services Service Units',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_STEPS,
      label: 'DeploymentManager Steps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_ROLLOUTS,
      label: 'DeploymentManager Rollouts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_OPERATIONRESULTS,
      label: 'DeploymentManager Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEPLOYMENTMANAGER_OPERATIONS,
      label: 'DeploymentManager Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_LOCATIONS,
      label: 'DevAI  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_LOCATIONS_OPERATIONSTATUSES,
      label: 'DevAI  Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_INSTANCES,
      label: 'DevAI Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_INSTANCES_EXPERIMENTS,
      label: 'DevAI Instances Experiments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_INSTANCES_SANDBOXES,
      label: 'DevAI Instances Sandboxes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_INSTANCES_SANDBOXES_EXPERIMENTS,
      label: 'DevAI Instances Sandboxes Experiments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_OPERATIONS,
      label: 'DevAI  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVAI_REGISTEREDSUBSCRIPTIONS,
      label: 'DevAI Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_OPERATIONS,
      label: 'DevCenter Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_LOCATIONS,
      label: 'DevCenter  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_LOCATIONS_OPERATIONSTATUSES,
      label: 'DevCenter  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS,
      label: 'DevCenter Devcenters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_CATALOGS,
      label: 'DevCenter Devcenters Catalogs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_ATTACHEDNETWORKS,
      label: 'DevCenter Devcenters Attachednetworks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_DEVBOXDEFINITIONS,
      label: 'DevCenter Devcenters Devboxdefinitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_ENVIRONMENTTYPES,
      label: 'DevCenter Devcenters Environment Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_GALLERIES,
      label: 'DevCenter Devcenters Galleries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_GALLERIES_IMAGES_VERSIONS,
      label: 'DevCenter Devcenters Galleries Images Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_GALLERIES_IMAGES,
      label: 'DevCenter Devcenters Galleries Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_IMAGES,
      label: 'DevCenter Devcenters Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_NETWORKCONNECTIONS,
      label: 'DevCenter Networkconnections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_NETWORKCONNECTIONS_HEALTHCHECKS,
      label: 'DevCenter Networkconnections Healthchecks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_PROJECTS,
      label: 'DevCenter Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_PROJECTS_ATTACHEDNETWORKS,
      label: 'DevCenter Projects Attachednetworks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_PROJECTS_ENVIRONMENTTYPES,
      label: 'DevCenter Projects Environment Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_PROJECTS_POOLS,
      label: 'DevCenter Projects Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_PROJECTS_POOLS_SCHEDULES,
      label: 'DevCenter Projects Pools Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_PROJECTS_DEVBOXDEFINITIONS,
      label: 'DevCenter Projects Devboxdefinitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_PROJECTS_ALLOWEDENVIRONMENTTYPES,
      label: 'DevCenter Projects Allowed Environment Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_CHECKNAMEAVAILABILITY,
      label: 'DevCenter Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_NETWORKCONNECTIONS_OUTBOUNDNETWORKDEPENDENCIESENDPOINTS,
      label:
        'DevCenter Networkconnections Outbound Network Dependencies Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_LOCATIONS_USAGES,
      label: 'DevCenter  Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_CATALOGS_DEVBOXDEFINITIONS,
      label: 'DevCenter Devcenters Catalogs Devboxdefinitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_CATALOGS_ENVIRONMENTDEFINITIONS,
      label: 'DevCenter Devcenters Catalogs Environmentdefinitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVCENTER_DEVCENTERS_CATALOGS_TASKS,
      label: 'DevCenter Devcenters Catalogs Tasks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVHUB_OPERATIONS,
      label: 'DevHub Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVHUB_WORKFLOWS,
      label: 'DevHub Workflows',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVHUB_LOCATIONS,
      label: 'DevHub Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVHUB_LOCATIONS_GITHUBOAUTH,
      label: 'DevHub Locations Githuboauth',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVHUB_LOCATIONS_GENERATEPREVIEWARTIFACTS,
      label: 'DevHub Locations Generate Preview Artifacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEREGISTRY_LOCATIONS,
      label: 'DeviceRegistry Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEREGISTRY_OPERATIONS,
      label: 'DeviceRegistry Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEREGISTRY_OPERATIONSTATUSES,
      label: 'DeviceRegistry Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEREGISTRY_LOCATIONS_OPERATIONSTATUSES,
      label: 'DeviceRegistry Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEREGISTRY_ASSETS,
      label: 'DeviceRegistry Assets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEREGISTRY_ASSETENDPOINTPROFILES,
      label: 'DeviceRegistry Asset Endpoint Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_CHECKNAMEAVAILABILITY,
      label: 'Devices Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_CHECKPROVISIONINGSERVICENAMEAVAILABILITY,
      label: 'Devices Check Provisioning Service Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_USAGES,
      label: 'Devices Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_OPERATIONS,
      label: 'Devices Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_OPERATIONRESULTS,
      label: 'Devices Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_PROVISIONINGSERVICEOPERATIONRESULTS,
      label: 'Devices Provisioning Service Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_LOCATIONS_PROVISIONINGSERVICEOPERATIONRESULTS,
      label: 'Devices Locations Provisioning Service Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_LOCATIONS,
      label: 'Devices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_LOCATIONS_OPERATIONRESULTS,
      label: 'Devices Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_IOTHUBS,
      label: 'Devices  Iot Hubs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_IOTHUBS_EVENTGRIDFILTERS,
      label: 'Devices  Iot Hubs Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_IOTHUBS_FAILOVER,
      label: 'Devices  Iot Hubs Failover',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_PROVISIONINGSERVICES,
      label: 'Devices  Provisioning Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICES_IOTHUBS_SECURITYSETTINGS,
      label: 'Devices  Iot Hubs Security Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_LOCATIONS,
      label: 'DeviceUpdate Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_LOCATIONS_OPERATIONSTATUSES,
      label: 'DeviceUpdate Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_OPERATIONS,
      label: 'DeviceUpdate Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_ACCOUNTS,
      label: 'DeviceUpdate Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_ACCOUNTS_INSTANCES,
      label: 'DeviceUpdate Accounts Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_CHECKNAMEAVAILABILITY,
      label: 'DeviceUpdate Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_REGISTEREDSUBSCRIPTIONS,
      label: 'DeviceUpdate Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_ACCOUNTS_PRIVATELINKRESOURCES,
      label: 'DeviceUpdate Accounts Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_ACCOUNTS_PRIVATEENDPOINTCONNECTIONS,
      label: 'DeviceUpdate Accounts Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVICEUPDATE_ACCOUNTS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'DeviceUpdate Accounts Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVOPSINFRASTRUCTURE_POOLS,
      label: 'DevOpsInfrastructure Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVOPSINFRASTRUCTURE_OPERATIONS,
      label: 'DevOpsInfrastructure  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVOPSINFRASTRUCTURE_LOCATIONS,
      label: 'DevOpsInfrastructure  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVOPSINFRASTRUCTURE_LOCATIONS_OPERATIONSTATUSES,
      label: 'DevOpsInfrastructure  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_LABS_ENVIRONMENTS,
      label: 'DevTestLab Labs Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_LABS,
      label: 'DevTestLab Labs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_SCHEDULES,
      label: 'DevTestLab Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_LABS_VIRTUALMACHINES,
      label: 'DevTestLab Labs Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_LABS_SERVICERUNNERS,
      label: 'DevTestLab Labs Service Runners',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_OPERATIONS,
      label: 'DevTestLab Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_LOCATIONS,
      label: 'DevTestLab Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DEVTESTLAB_LOCATIONS_OPERATIONS,
      label: 'DevTestLab Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_LOCATIONS,
      label: 'DigitalTwins Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'DigitalTwins Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_DIGITALTWINSINSTANCES,
      label: 'DigitalTwins Digital Twins Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_DIGITALTWINSINSTANCES_OPERATIONRESULTS,
      label: 'DigitalTwins Digital Twins Instances Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_LOCATIONS_OPERATIONRESULTS,
      label: 'DigitalTwins Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_LOCATIONS_OPERATIONSSTATUSES,
      label: 'DigitalTwins Locations Operations Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_DIGITALTWINSINSTANCES_ENDPOINTS,
      label: 'DigitalTwins Digital Twins Instances Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_DIGITALTWINSINSTANCES_TIMESERIESDATABASECONNECTIONS,
      label:
        'DigitalTwins Digital Twins Instances Time Series Database Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DIGITALTWINS_OPERATIONS,
      label: 'DigitalTwins Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_DATABASEACCOUNTS,
      label: 'DocumentDB Database Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_DATABASEACCOUNTNAMES,
      label: 'DocumentDB Database Account Names',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_OPERATIONS,
      label: 'DocumentDB Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_OPERATIONRESULTS,
      label: 'DocumentDB Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_OPERATIONSSTATUS,
      label: 'DocumentDB Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_OPERATIONSSTATUS,
      label: 'DocumentDB Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_OPERATIONRESULTS,
      label: 'DocumentDB Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS,
      label: 'DocumentDB Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'DocumentDB Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_RESTORABLEDATABASEACCOUNTS,
      label: 'DocumentDB Locations Restorable Database Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_RESTORABLEDATABASEACCOUNTS,
      label: 'DocumentDB Restorable Database Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_CASSANDRACLUSTERS,
      label: 'DocumentDB Cassandra Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_DATABASEACCOUNTS_ENCRYPTIONSCOPES,
      label: 'DocumentDB Database Accounts Encryption Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_MONGOCLUSTERS,
      label: 'DocumentDB Mongo Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_MONGOCLUSTEROPERATIONRESULTS,
      label: 'DocumentDB Locations Mongo Cluster Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_MONGOCLUSTERAZUREASYNCOPERATION,
      label: 'DocumentDB Locations Mongo Cluster Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_CHECKMONGOCLUSTERNAMEAVAILABILITY,
      label: 'DocumentDB Locations Check Mongo Cluster Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOCUMENTDB_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'DocumentDB Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_DOMAINS,
      label: 'DomainRegistration Domains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_DOMAINS_DOMAINOWNERSHIPIDENTIFIERS,
      label: 'DomainRegistration Domains Domain Ownership Identifiers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_TOPLEVELDOMAINS,
      label: 'DomainRegistration Top Level Domains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_CHECKDOMAINAVAILABILITY,
      label: 'DomainRegistration Check Domain Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_LISTDOMAINRECOMMENDATIONS,
      label: 'DomainRegistration List Domain Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_VALIDATEDOMAINREGISTRATIONINFORMATION,
      label: 'DomainRegistration Validate Domain Registration Information',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_GENERATESSOREQUEST,
      label: 'DomainRegistration Generate Sso Request',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_DOMAINREGISTRATION_OPERATIONS,
      label: 'DomainRegistration Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EASM_WORKSPACES,
      label: 'Easm Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EASM_WORKSPACES_LABELS,
      label: 'Easm Workspaces Labels',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EASM_OPERATIONS,
      label: 'Easm Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EASM_WORKSPACES_TASKS,
      label: 'Easm Workspaces Tasks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEMANAGEMENT_LOCATIONS,
      label: 'EdgeManagement Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEMANAGEMENT_OPERATIONS,
      label: 'EdgeManagement Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEMARKETPLACE_OPERATIONS,
      label: 'EdgeMarketplace Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEMARKETPLACE_LOCATIONS,
      label: 'EdgeMarketplace Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEMARKETPLACE_LOCATIONS_OPERATIONSTATUSES,
      label: 'EdgeMarketplace Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEMARKETPLACE_PUBLISHERS,
      label: 'EdgeMarketplace Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEMARKETPLACE_OFFERS,
      label: 'EdgeMarketplace Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_ADDRESSES,
      label: 'EdgeOrder Addresses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_ORDERITEMS,
      label: 'EdgeOrder Order Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_ORDERS,
      label: 'EdgeOrder Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS,
      label: 'EdgeOrder Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_ORDERS,
      label: 'EdgeOrder Locations Orders',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LISTPRODUCTFAMILIES,
      label: 'EdgeOrder List Product Families',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LISTCONFIGURATIONS,
      label: 'EdgeOrder List Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_PRODUCTFAMILIESMETADATA,
      label: 'EdgeOrder Product Families Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCICATALOG,
      label: 'EdgeOrder Locations Hci Catalog',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCICATALOG_VENDORS,
      label: 'EdgeOrder Locations Hci Catalog Vendors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCICATALOG_PLATFORMS,
      label: 'EdgeOrder Locations Hci Catalog Platforms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCICATALOG_PROJECTS,
      label: 'EdgeOrder Locations Hci Catalog Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCIFLIGHTCATALOG,
      label: 'EdgeOrder Locations Hci Flight Catalog',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCIFLIGHTCATALOG_VENDORS,
      label: 'EdgeOrder Locations Hci Flight Catalog Vendors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCIFLIGHTCATALOG_PLATFORMS,
      label: 'EdgeOrder Locations Hci Flight Catalog Platforms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_HCIFLIGHTCATALOG_PROJECTS,
      label: 'EdgeOrder Locations Hci Flight Catalog Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_OPERATIONS,
      label: 'EdgeOrder Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDER_LOCATIONS_OPERATIONRESULTS,
      label: 'EdgeOrder Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EDGEORDERPARTNER_OPERATIONS,
      label: 'EdgeOrderPartner Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_OPERATIONS,
      label: 'Elastic Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_LOCATIONS,
      label: 'Elastic Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_LOCATIONS_OPERATIONSTATUSES,
      label: 'Elastic Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_MONITORS,
      label: 'Elastic Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_MONITORS_TAGRULES,
      label: 'Elastic Monitors Tag Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_CHECKNAMEAVAILABILITY,
      label: 'Elastic Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_ELASTICVERSIONS,
      label: 'Elastic Elastic Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_GETORGANIZATIONAPIKEY,
      label: 'Elastic Get Organization Api Key',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTIC_GETELASTICORGANIZATIONTOAZURESUBSCRIPTIONMAPPING,
      label: 'Elastic Get Elastic Organization To Azure Subscription Mapping',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTICSAN_ELASTICSANS,
      label: 'ElasticSan Elastic Sans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTICSAN_ELASTICSANS_VOLUMEGROUPS,
      label: 'ElasticSan Elastic Sans Volume Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTICSAN_OPERATIONS,
      label: 'ElasticSan Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTICSAN_LOCATIONS_ASYNCOPERATIONS,
      label: 'ElasticSan Locations Asyncoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ELASTICSAN_LOCATIONS,
      label: 'ElasticSan Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ENTERPRISESUPPORT_ENTERPRISESUPPORTS,
      label: 'EnterpriseSupport  Enterprise Supports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ENTERPRISESUPPORT_OPERATIONSTATUSES,
      label: 'EnterpriseSupport Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ENTERPRISESUPPORT_VALIDATE,
      label: 'EnterpriseSupport Validate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ENTITLEMENTMANAGEMENT_OPERATIONS,
      label: 'EntitlementManagement  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_LOCATIONS,
      label: 'EventGrid Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_LOCATIONS_EVENTSUBSCRIPTIONS,
      label: 'EventGrid Locations Event Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_EVENTSUBSCRIPTIONS,
      label: 'EventGrid Event Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_TOPICS,
      label: 'EventGrid Topics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_DOMAINS,
      label: 'EventGrid Domains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_DOMAINS_TOPICS,
      label: 'EventGrid Domains Topics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_TOPICTYPES,
      label: 'EventGrid Topic Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_OPERATIONS,
      label: 'EventGrid Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_LOCATIONS_OPERATIONSSTATUS,
      label: 'EventGrid Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_LOCATIONS_OPERATIONRESULTS,
      label: 'EventGrid Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_LOCATIONS_TOPICTYPES,
      label: 'EventGrid Locations Topic Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_EXTENSIONTOPICS,
      label: 'EventGrid Extension Topics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_OPERATIONRESULTS,
      label: 'EventGrid Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_OPERATIONSSTATUS,
      label: 'EventGrid Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_SYSTEMTOPICS,
      label: 'EventGrid System Topics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_SYSTEMTOPICS_EVENTSUBSCRIPTIONS,
      label: 'EventGrid System Topics Event Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERREGISTRATIONS,
      label: 'EventGrid Partner Registrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERCONFIGURATIONS,
      label: 'EventGrid Partner Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_VERIFIEDPARTNERS,
      label: 'EventGrid Verified Partners',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_NAMESPACES,
      label: 'EventGrid Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERNAMESPACES,
      label: 'EventGrid Partner Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERTOPICS,
      label: 'EventGrid Partner Topics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERTOPICS_EVENTSUBSCRIPTIONS,
      label: 'EventGrid Partner Topics Event Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERNAMESPACES_EVENTCHANNELS,
      label: 'EventGrid Partner Namespaces Event Channels',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERNAMESPACES_CHANNELS,
      label: 'EventGrid Partner Namespaces Channels',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTGRID_PARTNERDESTINATIONS,
      label: 'EventGrid Partner Destinations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES,
      label: 'EventHub Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_CLUSTERS,
      label: 'EventHub Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_AUTHORIZATIONRULES,
      label: 'EventHub Namespaces Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_NETWORKRULESETS,
      label: 'EventHub Namespaces Networkrulesets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_PRIVATEENDPOINTCONNECTIONS,
      label: 'EventHub Namespaces Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'EventHub Namespaces Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_NETWORKSECURITYPERIMETERCONFIGURATIONS,
      label: 'EventHub Namespaces Network Security Perimeter Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_NETWORKSECURITYPERIMETERASSOCIATIONPROXIES,
      label:
        'EventHub Namespaces Network Security Perimeter Association Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_EVENTHUBS,
      label: 'EventHub Namespaces Eventhubs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_EVENTHUBS_AUTHORIZATIONRULES,
      label: 'EventHub Namespaces Eventhubs Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_EVENTHUBS_CONSUMERGROUPS,
      label: 'EventHub Namespaces Eventhubs Consumergroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_APPLICATIONGROUPS,
      label: 'EventHub Namespaces Application Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_CHECKNAMESPACEAVAILABILITY,
      label: 'EventHub Check Namespace Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_CHECKNAMEAVAILABILITY,
      label: 'EventHub Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_SKU,
      label: 'EventHub Sku',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_OPERATIONS,
      label: 'EventHub Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_DISASTERRECOVERYCONFIGS,
      label: 'EventHub Namespaces Disasterrecoveryconfigs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_NAMESPACES_DISASTERRECOVERYCONFIGS_CHECKNAMEAVAILABILITY,
      label:
        'EventHub Namespaces Disasterrecoveryconfigs Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_LOCATIONS,
      label: 'EventHub Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_LOCATIONS_OPERATIONSTATUS,
      label: 'EventHub Locations Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_LOCATIONS_CLUSTEROPERATIONRESULTS,
      label: 'EventHub Locations Cluster Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_LOCATIONS_NAMESPACEOPERATIONRESULTS,
      label: 'EventHub Locations Namespace Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'EventHub Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'EventHub Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EVENTHUB_AVAILABLECLUSTERREGIONS,
      label: 'EventHub Available Cluster Regions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXPERIMENTATION_OPERATIONS,
      label: 'Experimentation  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXTENDEDLOCATION_LOCATIONS,
      label: 'ExtendedLocation Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXTENDEDLOCATION_CUSTOMLOCATIONS,
      label: 'ExtendedLocation Custom Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXTENDEDLOCATION_CUSTOMLOCATIONS_ENABLEDRESOURCETYPES,
      label: 'ExtendedLocation Custom Locations Enabled Resource Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXTENDEDLOCATION_CUSTOMLOCATIONS_RESOURCESYNCRULES,
      label: 'ExtendedLocation Custom Locations Resource Sync Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXTENDEDLOCATION_LOCATIONS_OPERATIONSSTATUS,
      label: 'ExtendedLocation Locations Operationsstatus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXTENDEDLOCATION_LOCATIONS_OPERATIONRESULTS,
      label: 'ExtendedLocation Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_EXTENDEDLOCATION_OPERATIONS,
      label: 'ExtendedLocation Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FABRIC_CAPACITIES,
      label: 'Fabric Capacities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FABRIC_LOCATIONS,
      label: 'Fabric Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FABRIC_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Fabric Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FABRIC_LOCATIONS_OPERATIONRESULTS,
      label: 'Fabric Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FABRIC_LOCATIONS_OPERATIONSTATUSES,
      label: 'Fabric Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FABRIC_OPERATIONS,
      label: 'Fabric Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FALCON_NAMESPACES,
      label: 'Falcon Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FEATURES_FEATURES,
      label: 'Features Features',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FEATURES_PROVIDERS,
      label: 'Features Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FEATURES_FEATUREPROVIDERS,
      label: 'Features Feature Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FEATURES_SUBSCRIPTIONFEATUREREGISTRATIONS,
      label: 'Features Subscription Feature Registrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FEATURES_FEATUREPROVIDERNAMESPACES,
      label: 'Features Feature Provider Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FEATURES_FEATURECONFIGURATIONS,
      label: 'Features Feature Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FEATURES_OPERATIONS,
      label: 'Features Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FLUIDRELAY_FLUIDRELAYSERVERS,
      label: 'FluidRelay Fluid Relay Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FLUIDRELAY_OPERATIONS,
      label: 'FluidRelay  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FLUIDRELAY_FLUIDRELAYSERVERS_FLUIDRELAYCONTAINERS,
      label: 'FluidRelay Fluid Relay Servers Fluid Relay Containers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FLUIDRELAY_LOCATIONS,
      label: 'FluidRelay  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_FLUIDRELAY_LOCATIONS_OPERATIONSTATUSES,
      label: 'FluidRelay  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_GRAPHSERVICES_ACCOUNTS,
      label: 'GraphServices Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_GRAPHSERVICES_OPERATIONS,
      label: 'GraphServices  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_GRAPHSERVICES_REGISTEREDSUBSCRIPTIONS,
      label: 'GraphServices  Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_GRAPHSERVICES_LOCATIONS,
      label: 'GraphServices  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_GRAPHSERVICES_LOCATIONS_OPERATIONSTATUSES,
      label: 'GraphServices  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HANAONAZURE_HANAINSTANCES,
      label: 'HanaOnAzure Hana Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HANAONAZURE_SAPMONITORS,
      label: 'HanaOnAzure Sap Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HANAONAZURE_LOCATIONS_OPERATIONSSTATUS,
      label: 'HanaOnAzure Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HANAONAZURE_LOCATIONS,
      label: 'HanaOnAzure Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HANAONAZURE_LOCATIONS_OPERATIONS,
      label: 'HanaOnAzure Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HANAONAZURE_OPERATIONS,
      label: 'HanaOnAzure Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HARDWARESECURITYMODULES_CLOUDHSMCLUSTERS,
      label: 'HardwareSecurityModules Cloud Hsm Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HARDWARESECURITYMODULES_LOCATIONS,
      label: 'HardwareSecurityModules Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HARDWARESECURITYMODULES_OPERATIONS,
      label: 'HardwareSecurityModules Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERS,
      label: 'HDInsight Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERS_APPLICATIONS,
      label: 'HDInsight Clusters Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERS_OPERATIONRESULTS,
      label: 'HDInsight Clusters Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS,
      label: 'HDInsight Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_CAPABILITIES,
      label: 'HDInsight Locations Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_USAGES,
      label: 'HDInsight Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_BILLINGSPECS,
      label: 'HDInsight Locations Billing Specs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_OPERATIONRESULTS,
      label: 'HDInsight Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_AZUREASYNCOPERATIONS,
      label: 'HDInsight Locations Azureasyncoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_VALIDATECREATEREQUEST,
      label: 'HDInsight Locations Validate Create Request',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_OPERATIONS,
      label: 'HDInsight Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_OPERATIONSTATUSES,
      label: 'HDInsight Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERPOOLS,
      label: 'HDInsight Cluster Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERPOOLS_CLUSTERS,
      label: 'HDInsight Cluster Pools Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_CLUSTEROFFERINGVERSIONS,
      label: 'HDInsight Locations Cluster Offering Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_AVAILABLECLUSTERPOOLVERSIONS,
      label: 'HDInsight Locations Available Cluster Pool Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_AVAILABLECLUSTERVERSIONS,
      label: 'HDInsight Locations Available Cluster Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'HDInsight Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERPOOLS_CLUSTERS_SERVICECONFIGS,
      label: 'HDInsight Cluster Pools Clusters Service Configs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERPOOLS_CLUSTERS_INSTANCEVIEWS,
      label: 'HDInsight Cluster Pools Clusters Instance Views',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HDINSIGHT_CLUSTERPOOLS_CLUSTERS_JOBS,
      label: 'HDInsight Cluster Pools Clusters Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHBOT_OPERATIONS,
      label: 'HealthBot  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHBOT_LOCATIONS,
      label: 'HealthBot  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHBOT_LOCATIONS_OPERATIONSTATUSES,
      label: 'HealthBot  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHBOT_HEALTHBOTS,
      label: 'HealthBot Health Bots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_SERVICES,
      label: 'HealthcareApis Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_SERVICES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'HealthcareApis Services Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_SERVICES_PRIVATEENDPOINTCONNECTIONS,
      label: 'HealthcareApis Services Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_SERVICES_PRIVATELINKRESOURCES,
      label: 'HealthcareApis Services Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_SERVICES_IOMTCONNECTORS,
      label: 'HealthcareApis Services Iomtconnectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_SERVICES_IOMTCONNECTORS_CONNECTIONS,
      label: 'HealthcareApis Services Iomtconnectors Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_SERVICES_IOMTCONNECTORS_MAPPINGS,
      label: 'HealthcareApis Services Iomtconnectors Mappings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES,
      label: 'HealthcareApis Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'HealthcareApis Workspaces Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_PRIVATEENDPOINTCONNECTIONS,
      label: 'HealthcareApis Workspaces Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_PRIVATELINKRESOURCES,
      label: 'HealthcareApis Workspaces Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_DICOMSERVICES,
      label: 'HealthcareApis Workspaces Dicomservices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_IOTCONNECTORS,
      label: 'HealthcareApis Workspaces Iotconnectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_IOTCONNECTORS_FHIRDESTINATIONS,
      label: 'HealthcareApis Workspaces Iotconnectors Fhirdestinations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_FHIRSERVICES,
      label: 'HealthcareApis Workspaces Fhirservices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_WORKSPACES_EVENTGRIDFILTERS,
      label: 'HealthcareApis Workspaces Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_LOCATIONS,
      label: 'HealthcareApis Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_LOCATIONS_OPERATIONRESULTS,
      label: 'HealthcareApis Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_CHECKNAMEAVAILABILITY,
      label: 'HealthcareApis Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_OPERATIONS,
      label: 'HealthcareApis Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHCAREAPIS_VALIDATEMEDTECHMAPPINGS,
      label: 'HealthcareApis Validate Medtech Mappings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHDATAAISERVICES_LOCATIONS,
      label: 'HealthDataAIServices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHDATAAISERVICES_LOCATIONS_OPERATIONSTATUSES,
      label: 'HealthDataAIServices Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHDATAAISERVICES_OPERATIONS,
      label: 'HealthDataAIServices  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HEALTHMODEL_OPERATIONS,
      label: 'HealthModel  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_OPERATIONS,
      label: 'Help Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_OPERATIONRESULTS,
      label: 'Help Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_DISCOVERYSOLUTIONS,
      label: 'Help Discovery Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_DISCOVERSOLUTIONS,
      label: 'Help Discover Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_DIAGNOSTICS,
      label: 'Help Diagnostics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_CHECKNAMEAVAILABILITY,
      label: 'Help Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_SOLUTIONS,
      label: 'Help Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HELP_TROUBLESHOOTERS,
      label: 'Help Troubleshooters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCLOUD_CLOUDCONNECTORS,
      label: 'HybridCloud Cloud Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCLOUD_CLOUDCONNECTIONS,
      label: 'HybridCloud Cloud Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES,
      label: 'HybridCompute Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES_HYBRIDIDENTITYMETADATA,
      label: 'HybridCompute Machines Hybrid Identity Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES_PRIVATELINKSCOPES,
      label: 'HybridCompute Machines Private Link Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES_EXTENSIONS,
      label: 'HybridCompute Machines Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS,
      label: 'HybridCompute Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS_PUBLISHERS,
      label: 'HybridCompute Locations Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS_PUBLISHERS_EXTENSIONTYPES,
      label: 'HybridCompute Locations Publishers Extension Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS_PUBLISHERS_EXTENSIONTYPES_VERSIONS,
      label: 'HybridCompute Locations Publishers Extension Types Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS_OPERATIONSTATUS,
      label: 'HybridCompute Locations Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS_OPERATIONRESULTS,
      label: 'HybridCompute Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_OPERATIONS,
      label: 'HybridCompute Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES_ASSESSPATCHES,
      label: 'HybridCompute Machines Assess Patches',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES_INSTALLPATCHES,
      label: 'HybridCompute Machines Install Patches',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS_UPDATECENTEROPERATIONRESULTS,
      label: 'HybridCompute Locations Update Center Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_PRIVATELINKSCOPES,
      label: 'HybridCompute Private Link Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_PRIVATELINKSCOPES_PRIVATEENDPOINTCONNECTIONS,
      label: 'HybridCompute Private Link Scopes Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_PRIVATELINKSCOPES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label:
        'HybridCompute Private Link Scopes Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LOCATIONS_PRIVATELINKSCOPES,
      label: 'HybridCompute Locations Private Link Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_OSTYPE,
      label: 'HybridCompute Os Type',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_OSTYPE_AGENTVERSIONS,
      label: 'HybridCompute Os Type Agent Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_OSTYPE_AGENTVERSIONS_LATEST,
      label: 'HybridCompute Os Type Agent Versions Latest',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES_RUNCOMMANDS,
      label: 'HybridCompute Machines Runcommands',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_MACHINES_LICENSEPROFILES,
      label: 'HybridCompute Machines License Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_LICENSES,
      label: 'HybridCompute Licenses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_VALIDATELICENSE,
      label: 'HybridCompute Validate License',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCOMPUTE_PRIVATELINKSCOPES_NETWORKSECURITYPERIMETERASSOCIATIONPROXIES,
      label:
        'HybridCompute Private Link Scopes Network Security Perimeter Association Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONNECTIVITY_ENDPOINTS,
      label: 'HybridConnectivity Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONNECTIVITY_OPERATIONS,
      label: 'HybridConnectivity  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONNECTIVITY_LOCATIONS,
      label: 'HybridConnectivity  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONNECTIVITY_LOCATIONS_OPERATIONSTATUSES,
      label: 'HybridConnectivity  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_LOCATIONS,
      label: 'HybridContainerService  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_LOCATIONS_OPERATIONSTATUSES,
      label: 'HybridContainerService  Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_PROVISIONEDCLUSTERS,
      label: 'HybridContainerService Provisioned Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_PROVISIONEDCLUSTERS_HYBRIDIDENTITYMETADATA,
      label:
        'HybridContainerService Provisioned Clusters Hybrid Identity Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_PROVISIONEDCLUSTERS_AGENTPOOLS,
      label: 'HybridContainerService Provisioned Clusters Agent Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_VIRTUALNETWORKS,
      label: 'HybridContainerService Virtual Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_OPERATIONS,
      label: 'HybridContainerService  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_PROVISIONEDCLUSTERS_UPGRADEPROFILES,
      label: 'HybridContainerService Provisioned Clusters Upgrade Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_KUBERNETESVERSIONS,
      label: 'HybridContainerService Kubernetes Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_SKUS,
      label: 'HybridContainerService Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDCONTAINERSERVICE_PROVISIONEDCLUSTERINSTANCES,
      label: 'HybridContainerService Provisioned Cluster Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_OPERATIONS,
      label: 'HybridNetwork  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_LOCATIONS,
      label: 'HybridNetwork  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_LOCATIONS_OPERATIONSTATUSES,
      label: 'HybridNetwork  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_DEVICES,
      label: 'HybridNetwork Devices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_NETWORKFUNCTIONS,
      label: 'HybridNetwork Networkfunctions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_NETWORKFUNCTIONVENDORS,
      label: 'HybridNetwork Network Function Vendors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_NETWORKFUNCTIONS_COMPONENTS,
      label: 'HybridNetwork Network Functions Components',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_SITES,
      label: 'HybridNetwork Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_SITENETWORKSERVICES,
      label: 'HybridNetwork Site Network Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_CONFIGURATIONGROUPVALUES,
      label: 'HybridNetwork Configuration Group Values',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_PUBLISHERS,
      label: 'HybridNetwork Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_PUBLISHERS_NETWORKFUNCTIONDEFINITIONGROUPS,
      label: 'HybridNetwork Publishers Network Function Definition Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_PUBLISHERS_NETWORKFUNCTIONDEFINITIONGROUPS_NETWORKFUNCTIONDEFINITIONVERSIONS,
      label:
        'HybridNetwork Publishers Network Function Definition Groups Network Function Definition Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_PUBLISHERS_ARTIFACTSTORES,
      label: 'HybridNetwork Publishers Artifact Stores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_PUBLISHERS_ARTIFACTSTORES_ARTIFACTMANIFESTS,
      label: 'HybridNetwork Publishers Artifact Stores Artifact Manifests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_PUBLISHERS_ARTIFACTSTORES_ARTIFACTS,
      label: 'HybridNetwork Publishers Artifactstores Artifacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_HYBRIDNETWORK_PUBLISHERS_ARTIFACTSTORES_ARTIFACTVERSIONS,
      label: 'HybridNetwork Publishers Artifactstores Artifactversions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IMPACT_OPERATIONS,
      label: 'Impact  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_SPACES,
      label: 'IntegrationSpaces  Spaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_SPACES_INFRASTRUCTURERESOURCES,
      label: 'IntegrationSpaces  Spaces  Infrastructure Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_SPACES_APPLICATIONS,
      label: 'IntegrationSpaces  Spaces  Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_SPACES_APPLICATIONS_RESOURCES,
      label: 'IntegrationSpaces  Spaces Applications Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_SPACES_APPLICATIONS_BUSINESSPROCESSES,
      label: 'IntegrationSpaces  Spaces Applications  Business Processes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_SPACES_APPLICATIONS_BUSINESSPROCESSES_VERSIONS,
      label:
        'IntegrationSpaces  Spaces Applications  Business Processes Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_LOCATIONS,
      label: 'IntegrationSpaces Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_LOCATIONS_OPERATIONSTATUSES,
      label: 'IntegrationSpaces Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_INTEGRATIONSPACES_OPERATIONS,
      label: 'IntegrationSpaces Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTCENTRAL_IOTAPPS,
      label: 'IoTCentral  Io T Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTCENTRAL_CHECKNAMEAVAILABILITY,
      label: 'IoTCentral Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTCENTRAL_CHECKSUBDOMAINAVAILABILITY,
      label: 'IoTCentral Check Subdomain Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTCENTRAL_OPERATIONS,
      label: 'IoTCentral Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTCENTRAL_LOCATIONS,
      label: 'IoTCentral Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTCENTRAL_LOCATIONS_OPERATIONRESULTS,
      label: 'IoTCentral Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTCENTRAL_APPTEMPLATES,
      label: 'IoTCentral App Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTFIRMWAREDEFENSE_OPERATIONS,
      label: 'IoTFirmwareDefense Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTFIRMWAREDEFENSE_WORKSPACES,
      label: 'IoTFirmwareDefense Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTFIRMWAREDEFENSE_WORKSPACES_FIRMWARES,
      label: 'IoTFirmwareDefense Workspaces Firmwares',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSDATAPROCESSOR_LOCATIONS,
      label: 'IoTOperationsDataProcessor Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSDATAPROCESSOR_LOCATIONS_OPERATIONSTATUSES,
      label: 'IoTOperationsDataProcessor Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSDATAPROCESSOR_INSTANCES,
      label: 'IoTOperationsDataProcessor Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSDATAPROCESSOR_INSTANCES_DATASETS,
      label: 'IoTOperationsDataProcessor Instances Datasets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSDATAPROCESSOR_INSTANCES_PIPELINES,
      label: 'IoTOperationsDataProcessor Instances Pipelines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSDATAPROCESSOR_OPERATIONS,
      label: 'IoTOperationsDataProcessor Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_LOCATIONS,
      label: 'IoTOperationsMQ  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_OPERATIONS,
      label: 'IoTOperationsMQ  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_LOCATIONS_OPERATIONSTATUSES,
      label: 'IoTOperationsMQ  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ,
      label: 'IoTOperationsMQ Mq',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_BROKER,
      label: 'IoTOperationsMQ Mq Broker',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_BROKER_AUTHENTICATION,
      label: 'IoTOperationsMQ Mq Broker Authentication',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_BROKER_AUTHORIZATION,
      label: 'IoTOperationsMQ Mq Broker Authorization',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_BROKER_LISTENER,
      label: 'IoTOperationsMQ Mq Broker Listener',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_DATALAKECONNECTOR,
      label: 'IoTOperationsMQ Mq Data Lake Connector',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_DATALAKECONNECTOR_TOPICMAP,
      label: 'IoTOperationsMQ Mq Data Lake Connector Topic Map',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_DIAGNOSTICSERVICE,
      label: 'IoTOperationsMQ Mq Diagnostic Service',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_KAFKACONNECTOR,
      label: 'IoTOperationsMQ Mq Kafka Connector',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_KAFKACONNECTOR_TOPICMAP,
      label: 'IoTOperationsMQ Mq Kafka Connector Topic Map',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_MQTTBRIDGECONNECTOR,
      label: 'IoTOperationsMQ Mq Mqtt Bridge Connector',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSMQ_MQ_MQTTBRIDGECONNECTOR_TOPICMAP,
      label: 'IoTOperationsMQ Mq Mqtt Bridge Connector Topic Map',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSORCHESTRATOR_LOCATIONS,
      label: 'IoTOperationsOrchestrator Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSORCHESTRATOR_LOCATIONS_OPERATIONSTATUSES,
      label: 'IoTOperationsOrchestrator Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSORCHESTRATOR_TARGETS,
      label: 'IoTOperationsOrchestrator Targets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSORCHESTRATOR_SOLUTIONS,
      label: 'IoTOperationsOrchestrator Solutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSORCHESTRATOR_INSTANCES,
      label: 'IoTOperationsOrchestrator Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTOPERATIONSORCHESTRATOR_OPERATIONS,
      label: 'IoTOperationsOrchestrator Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_OPERATIONS,
      label: 'IoTSecurity  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_DEFENDERSETTINGS,
      label: 'IoTSecurity Defender Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS,
      label: 'IoTSecurity Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_DEVICEGROUPS,
      label: 'IoTSecurity Locations Device Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_DEVICEGROUPS_DEVICES,
      label: 'IoTSecurity Locations Device Groups Devices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_ENDPOINTS,
      label: 'IoTSecurity Locations Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_DEVICEGROUPS_VULNERABILITIES,
      label: 'IoTSecurity Locations Device Groups Vulnerabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_DEVICEGROUPS_ALERTS,
      label: 'IoTSecurity Locations Device Groups Alerts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_DEVICEGROUPS_ALERTS_PCAPS,
      label: 'IoTSecurity Locations Device Groups Alerts Pcaps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_DEVICEGROUPS_RECOMMENDATIONS,
      label: 'IoTSecurity Locations Device Groups Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_SITES,
      label: 'IoTSecurity Locations Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LOCATIONS_SITES_SENSORS,
      label: 'IoTSecurity Locations Sites Sensors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_SITES,
      label: 'IoTSecurity Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_SENSORS,
      label: 'IoTSecurity Sensors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_ONPREMISESENSORS,
      label: 'IoTSecurity On Premise Sensors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_ALERTTYPES,
      label: 'IoTSecurity Alert Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_RECOMMENDATIONTYPES,
      label: 'IoTSecurity Recommendation Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_IOTSECURITY_LICENSESKUS,
      label: 'IoTSecurity License Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETES_CONNECTEDCLUSTERS,
      label: 'Kubernetes Connected Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETES_LOCATIONS,
      label: 'Kubernetes Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETES_LOCATIONS_OPERATIONSTATUSES,
      label: 'Kubernetes Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETES_REGISTEREDSUBSCRIPTIONS,
      label: 'Kubernetes Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETES_OPERATIONS,
      label: 'Kubernetes  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_SOURCECONTROLCONFIGURATIONS,
      label: 'KubernetesConfiguration Source Control Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_EXTENSIONS,
      label: 'KubernetesConfiguration Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_FLUXCONFIGURATIONS,
      label: 'KubernetesConfiguration Flux Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_OPERATIONS,
      label: 'KubernetesConfiguration Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_EXTENSIONTYPES,
      label: 'KubernetesConfiguration Extension Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_LOCATIONS_EXTENSIONTYPES,
      label: 'KubernetesConfiguration Locations Extension Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_LOCATIONS_EXTENSIONTYPES_VERSIONS,
      label: 'KubernetesConfiguration Locations Extension Types Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_PRIVATELINKSCOPES,
      label: 'KubernetesConfiguration Private Link Scopes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_PRIVATELINKSCOPES_PRIVATEENDPOINTCONNECTIONS,
      label:
        'KubernetesConfiguration Private Link Scopes Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESCONFIGURATION_PRIVATELINKSCOPES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label:
        'KubernetesConfiguration Private Link Scopes Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESRUNTIME_LOADBALANCERS,
      label: 'KubernetesRuntime Load Balancers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESRUNTIME_BGPPEERS,
      label: 'KubernetesRuntime Bgp Peers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUBERNETESRUNTIME_OPERATIONS,
      label: 'KubernetesRuntime Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS,
      label: 'Kusto Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_DATABASES,
      label: 'Kusto Clusters Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_ATTACHEDDATABASECONFIGURATIONS,
      label: 'Kusto Clusters Attacheddatabaseconfigurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_PRINCIPALASSIGNMENTS,
      label: 'Kusto Clusters Principalassignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_DATABASES_EVENTHUBCONNECTIONS,
      label: 'Kusto Clusters Databases Eventhubconnections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_DATABASES_DATACONNECTIONS,
      label: 'Kusto Clusters Databases Dataconnections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_DATABASES_PRINCIPALASSIGNMENTS,
      label: 'Kusto Clusters Databases Principalassignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_LOCATIONS_OPERATIONRESULTS,
      label: 'Kusto Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_LOCATIONS,
      label: 'Kusto Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Kusto Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_LOCATIONS_SKUS,
      label: 'Kusto Locations Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_OPERATIONS,
      label: 'Kusto Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_DATABASES_SCRIPTS,
      label: 'Kusto Clusters Databases Scripts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_MANAGEDPRIVATEENDPOINTS,
      label: 'Kusto Clusters Managed Private Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_KUSTO_CLUSTERS_SANDBOXCUSTOMIMAGES,
      label: 'Kusto Clusters Sandbox Custom Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_LABPLANS,
      label: 'LabServices Labplans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_LABS,
      label: 'LabServices Labs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_LABACCOUNTS,
      label: 'LabServices Labaccounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_LOCATIONS_OPERATIONRESULTS,
      label: 'LabServices Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_LOCATIONS_OPERATIONS,
      label: 'LabServices Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_OPERATIONS,
      label: 'LabServices Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_USERS,
      label: 'LabServices Users',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_LOCATIONS,
      label: 'LabServices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LABSERVICES_LOCATIONS_USAGES,
      label: 'LabServices Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_OPERATIONS,
      label: 'LoadTestService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_CHECKNAMEAVAILABILITY,
      label: 'LoadTestService Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_LOADTESTS,
      label: 'LoadTestService Loadtests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_LOCATIONS,
      label: 'LoadTestService  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_LOCATIONS_OPERATIONSTATUSES,
      label: 'LoadTestService  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_REGISTEREDSUBSCRIPTIONS,
      label: 'LoadTestService Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_LOADTESTS_OUTBOUNDNETWORKDEPENDENCIESENDPOINTS,
      label:
        'LoadTestService Loadtests Outbound Network Dependencies Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOADTESTSERVICE_LOCATIONS_QUOTAS,
      label: 'LoadTestService  Locations  Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_WORKFLOWS,
      label: 'Logic Workflows',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_LOCATIONS_WORKFLOWS,
      label: 'Logic Locations Workflows',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_LOCATIONS_VALIDATEWORKFLOWEXPORT,
      label: 'Logic Locations Validate Workflow Export',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_LOCATIONS_WORKFLOWEXPORT,
      label: 'Logic Locations Workflow Export',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_LOCATIONS,
      label: 'Logic Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_OPERATIONS,
      label: 'Logic Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_INTEGRATIONACCOUNTS,
      label: 'Logic Integration Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_INTEGRATIONSERVICEENVIRONMENTS,
      label: 'Logic Integration Service Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_INTEGRATIONSERVICEENVIRONMENTS_MANAGEDAPIS,
      label: 'Logic Integration Service Environments Managed Apis',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGIC_LOCATIONS_GENERATECOPILOTRESPONSE,
      label: 'Logic Locations Generate Copilot Response',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_OPERATIONS,
      label: 'Logz Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_LOCATIONS,
      label: 'Logz Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_REGISTEREDSUBSCRIPTIONS,
      label: 'Logz Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_LOCATIONS_OPERATIONSTATUSES,
      label: 'Logz Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_MONITORS,
      label: 'Logz Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_MONITORS_TAGRULES,
      label: 'Logz Monitors Tag Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_MONITORS_SINGLESIGNONCONFIGURATIONS,
      label: 'Logz Monitors Single Sign On Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_MONITORS_ACCOUNTS,
      label: 'Logz Monitors Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_LOGZ_MONITORS_ACCOUNTS_TAGRULES,
      label: 'Logz Monitors Accounts Tag Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNING_WORKSPACES,
      label: 'MachineLearning  Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNING_WEBSERVICES,
      label: 'MachineLearning Web Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNING_OPERATIONS,
      label: 'MachineLearning Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNING_LOCATIONS,
      label: 'MachineLearning Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNING_LOCATIONS_OPERATIONS,
      label: 'MachineLearning Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNING_LOCATIONS_OPERATIONSSTATUS,
      label: 'MachineLearning Locations Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNING_COMMITMENTPLANS,
      label: 'MachineLearning Commitment Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_BATCHENDPOINTS,
      label: 'MachineLearningServices Workspaces Batch Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_BATCHENDPOINTS_DEPLOYMENTS,
      label: 'MachineLearningServices Workspaces Batch Endpoints Deployments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES,
      label: 'MachineLearningServices Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES,
      label: 'MachineLearningServices Registries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_REGISTRYOPERATIONSSTATUS,
      label: 'MachineLearningServices Locations Registry Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_ONLINEENDPOINTS,
      label: 'MachineLearningServices Workspaces Online Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_ONLINEENDPOINTS_DEPLOYMENTS,
      label: 'MachineLearningServices Workspaces Online Endpoints Deployments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_ONLINEENDPOINTS_DEPLOYMENTS_SKUS,
      label:
        'MachineLearningServices Workspaces Online Endpoints Deployments Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_COMPUTES,
      label: 'MachineLearningServices Workspaces Computes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_JOBS,
      label: 'MachineLearningServices Workspaces Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_CODES,
      label: 'MachineLearningServices Workspaces Codes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_CODES_VERSIONS,
      label: 'MachineLearningServices Workspaces Codes Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_COMPONENTS,
      label: 'MachineLearningServices Workspaces Components',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_COMPONENTS_VERSIONS,
      label: 'MachineLearningServices Workspaces Components Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_ENVIRONMENTS,
      label: 'MachineLearningServices Workspaces Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_ENVIRONMENTS_VERSIONS,
      label: 'MachineLearningServices Workspaces Environments Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_DATA,
      label: 'MachineLearningServices Workspaces Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_DATA_VERSIONS,
      label: 'MachineLearningServices Workspaces Data Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_DATASETS,
      label: 'MachineLearningServices Workspaces Datasets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_SERVICES,
      label: 'MachineLearningServices Workspaces Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_DATASTORES,
      label: 'MachineLearningServices Workspaces Datastores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_EVENTGRIDFILTERS,
      label: 'MachineLearningServices Workspaces Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_MODELS,
      label: 'MachineLearningServices Workspaces Models',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_MODELS_VERSIONS,
      label: 'MachineLearningServices Workspaces Models Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_OPERATIONS,
      label: 'MachineLearningServices Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS,
      label: 'MachineLearningServices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_COMPUTEOPERATIONSSTATUS,
      label: 'MachineLearningServices Locations Compute Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_MFEOPERATIONRESULTS,
      label: 'MachineLearningServices Locations Mfe Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_MFEOPERATIONSSTATUS,
      label: 'MachineLearningServices Locations Mfe Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_WORKSPACEOPERATIONSSTATUS,
      label: 'MachineLearningServices Locations Workspace Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_USAGES,
      label: 'MachineLearningServices Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_VMSIZES,
      label: 'MachineLearningServices Locations Vmsizes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_QUOTAS,
      label: 'MachineLearningServices Locations Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_LOCATIONS_UPDATEQUOTAS,
      label: 'MachineLearningServices Locations Updatequotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_LINKEDSERVICES,
      label: 'MachineLearningServices Workspaces Linked Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_LABELINGJOBS,
      label: 'MachineLearningServices Workspaces Labeling Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_SCHEDULES,
      label: 'MachineLearningServices Workspaces Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_FEATURESETS,
      label: 'MachineLearningServices Workspaces Featuresets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_SERVERLESSENDPOINTS,
      label: 'MachineLearningServices Workspaces Serverless Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_FEATURESETS_VERSIONS,
      label: 'MachineLearningServices Workspaces Featuresets Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_FEATURESTOREENTITIES,
      label: 'MachineLearningServices Workspaces Featurestore Entities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_FEATURESTOREENTITIES_VERSIONS,
      label:
        'MachineLearningServices Workspaces Featurestore Entities Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_WORKSPACES_ENDPOINTS,
      label: 'MachineLearningServices Workspaces Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_CODES,
      label: 'MachineLearningServices Registries Codes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_CODES_VERSIONS,
      label: 'MachineLearningServices Registries Codes Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_COMPONENTS,
      label: 'MachineLearningServices Registries Components',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_COMPONENTS_VERSIONS,
      label: 'MachineLearningServices Registries Components Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_DATA,
      label: 'MachineLearningServices Registries Data',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_DATA_VERSIONS,
      label: 'MachineLearningServices Registries Data Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_DATAREFERENCES,
      label: 'MachineLearningServices Registries Datareferences',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_DATAREFERENCES_VERSIONS,
      label: 'MachineLearningServices Registries Datareferences Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_ENVIRONMENTS,
      label: 'MachineLearningServices Registries Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_ENVIRONMENTS_VERSIONS,
      label: 'MachineLearningServices Registries Environments Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_MODELS,
      label: 'MachineLearningServices Registries Models',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_REGISTRIES_MODELS_VERSIONS,
      label: 'MachineLearningServices Registries Models Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MACHINELEARNINGSERVICES_CAPACITYRESERVATIONGROUPS,
      label: 'MachineLearningServices Capacity Reservation Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAINTENANCE_MAINTENANCECONFIGURATIONS,
      label: 'Maintenance Maintenance Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAINTENANCE_UPDATES,
      label: 'Maintenance Updates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAINTENANCE_CONFIGURATIONASSIGNMENTS,
      label: 'Maintenance Configuration Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAINTENANCE_APPLYUPDATES,
      label: 'Maintenance Apply Updates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAINTENANCE_PUBLICMAINTENANCECONFIGURATIONS,
      label: 'Maintenance Public Maintenance Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAINTENANCE_OPERATIONS,
      label: 'Maintenance Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_OPERATIONS,
      label: 'ManagedNetworkFabric  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKFABRICCONTROLLERS,
      label: 'ManagedNetworkFabric  Network Fabric Controllers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_LOCATIONS,
      label: 'ManagedNetworkFabric  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_LOCATIONS_OPERATIONSTATUSES,
      label: 'ManagedNetworkFabric  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKFABRICS,
      label: 'ManagedNetworkFabric  Network Fabrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKRACKS,
      label: 'ManagedNetworkFabric  Network Racks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKDEVICES,
      label: 'ManagedNetworkFabric  Network Devices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKDEVICES_NETWORKINTERFACES,
      label: 'ManagedNetworkFabric  Network Devices  Network Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_L2ISOLATIONDOMAINS,
      label: 'ManagedNetworkFabric  L2 Isolation Domains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_L3ISOLATIONDOMAINS,
      label: 'ManagedNetworkFabric  L3 Isolation Domains',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_ACCESSCONTROLLISTS,
      label: 'ManagedNetworkFabric Accesscontrollists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_ROUTEPOLICIES,
      label: 'ManagedNetworkFabric  Route Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_L3ISOLATIONDOMAINS_EXTERNALNETWORKS,
      label: 'ManagedNetworkFabric  L3 Isolation Domains External Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_L3ISOLATIONDOMAINS_INTERNALNETWORKS,
      label: 'ManagedNetworkFabric  L3 Isolation Domains Internal Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKFABRICS_NETWORKTONETWORKINTERCONNECTS,
      label:
        'ManagedNetworkFabric  Network Fabrics  Network To Network Interconnects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_IPEXTENDEDCOMMUNITIES,
      label: 'ManagedNetworkFabric  Ip Extended Communities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_IPCOMMUNITIES,
      label: 'ManagedNetworkFabric  Ip Communities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_IPPREFIXES,
      label: 'ManagedNetworkFabric  Ip Prefixes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_INTERNETGATEWAYS,
      label: 'ManagedNetworkFabric  Internet Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_INTERNETGATEWAYRULES,
      label: 'ManagedNetworkFabric Internetgatewayrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKPACKETBROKERS,
      label: 'ManagedNetworkFabric Networkpacketbrokers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKTAPS,
      label: 'ManagedNetworkFabric Networktaps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NETWORKTAPRULES,
      label: 'ManagedNetworkFabric Networktaprules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDNETWORKFABRIC_NEIGHBORGROUPS,
      label: 'ManagedNetworkFabric Neighborgroups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDSERVICES_REGISTRATIONDEFINITIONS,
      label: 'ManagedServices Registration Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDSERVICES_REGISTRATIONASSIGNMENTS,
      label: 'ManagedServices Registration Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDSERVICES_OPERATIONS,
      label: 'ManagedServices Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDSERVICES_MARKETPLACEREGISTRATIONDEFINITIONS,
      label: 'ManagedServices Marketplace Registration Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEDSERVICES_OPERATIONSTATUSES,
      label: 'ManagedServices Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_RESOURCES,
      label: 'Management Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_MANAGEMENTGROUPS,
      label: 'Management Management Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_GETENTITIES,
      label: 'Management Get Entities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_MANAGEMENTGROUPS_SETTINGS,
      label: 'Management Management Groups Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_CHECKNAMEAVAILABILITY,
      label: 'Management Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_OPERATIONRESULTS,
      label: 'Management Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_OPERATIONRESULTS_ASYNCOPERATION,
      label: 'Management Operation Results Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_OPERATIONS,
      label: 'Management Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_TENANTBACKFILLSTATUS,
      label: 'Management Tenant Backfill Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANAGEMENT_STARTTENANTBACKFILL,
      label: 'Management Start Tenant Backfill',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANUFACTURINGPLATFORM_LOCATIONS,
      label: 'ManufacturingPlatform Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MANUFACTURINGPLATFORM_OPERATIONS,
      label: 'ManufacturingPlatform  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAPS_ACCOUNTS,
      label: 'Maps Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAPS_ACCOUNTS_CREATORS,
      label: 'Maps Accounts Creators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAPS_ACCOUNTS_EVENTGRIDFILTERS,
      label: 'Maps Accounts Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MAPS_OPERATIONS,
      label: 'Maps Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_REGISTER,
      label: 'Marketplace Register',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATEGALLERYITEMS,
      label: 'Marketplace Privategalleryitems',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRODUCTS,
      label: 'Marketplace Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERS,
      label: 'Marketplace Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_MACC,
      label: 'Marketplace Macc',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERTYPES,
      label: 'Marketplace Offer Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERTYPES_PUBLISHERS,
      label: 'Marketplace Offer Types Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERTYPES_PUBLISHERS_OFFERS,
      label: 'Marketplace Offer Types Publishers Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERTYPES_PUBLISHERS_OFFERS_PLANS,
      label: 'Marketplace Offer Types Publishers Offers Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERTYPES_PUBLISHERS_OFFERS_PLANS_CONFIGS,
      label: 'Marketplace Offer Types Publishers Offers Plans Configs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERTYPES_PUBLISHERS_OFFERS_PLANS_CONFIGS_IMPORTIMAGE,
      label:
        'Marketplace Offer Types Publishers Offers Plans Configs Import Image',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OFFERTYPES_PUBLISHERS_OFFERS_PLANS_AGREEMENTS,
      label: 'Marketplace Offer Types Publishers Offers Plans Agreements',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_OPERATIONS,
      label: 'Marketplace Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_LISTAVAILABLEOFFERS,
      label: 'Marketplace List Available Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PUBLISHERS,
      label: 'Marketplace Publishers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PUBLISHERS_OFFERS,
      label: 'Marketplace Publishers Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PUBLISHERS_OFFERS_AMENDMENTS,
      label: 'Marketplace Publishers Offers Amendments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORECLIENT,
      label: 'Marketplace Private Store Client',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES,
      label: 'Marketplace Private Stores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_OFFERS,
      label: 'Marketplace Private Stores Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_SEARCH,
      label: 'Marketplace Search',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_REQUESTAPPROVALS_QUERY,
      label: 'Marketplace Private Stores Request Approvals Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_REQUESTAPPROVALS_WITHDRAWPLAN,
      label: 'Marketplace Private Stores Request Approvals Withdraw Plan',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_REQUESTAPPROVALS,
      label: 'Marketplace Private Stores  Request Approvals',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_QUERYNOTIFICATIONSSTATE,
      label: 'Marketplace Private Stores Query Notifications State',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_FETCHALLSUBSCRIPTIONSINTENANT,
      label: 'Marketplace Private Stores Fetch All Subscriptions In Tenant',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_LISTNEWPLANSNOTIFICATIONS,
      label: 'Marketplace Private Stores List New Plans Notifications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_LISTSTOPSELLOFFERSPLANSNOTIFICATIONS,
      label:
        'Marketplace Private Stores List Stop Sell Offers Plans Notifications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_LISTSUBSCRIPTIONSCONTEXT,
      label: 'Marketplace Private Stores List Subscriptions Context',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_OFFERS_ACKNOWLEDGENOTIFICATION,
      label: 'Marketplace Private Stores Offers Acknowledge Notification',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_ADMINREQUESTAPPROVALS,
      label: 'Marketplace Private Stores  Admin Request Approvals',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS,
      label: 'Marketplace Private Stores Collections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_APPROVEALLITEMS,
      label: 'Marketplace Private Stores Collections Approve All Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_DISABLEAPPROVEALLITEMS,
      label: 'Marketplace Private Stores Collections Disable Approve All Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_OFFERS,
      label: 'Marketplace Private Stores Collections Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_MAPOFFERSTOCONTEXTS,
      label: 'Marketplace Private Stores Collections Map Offers To Contexts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_QUERYRULES,
      label: 'Marketplace Private Stores Collections Query Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_SETRULES,
      label: 'Marketplace Private Stores Collections Set Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_OFFERS_UPSERTOFFERWITHMULTICONTEXT,
      label:
        'Marketplace Private Stores Collections Offers Upsert Offer With Multi Context',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_BULKCOLLECTIONSACTION,
      label: 'Marketplace Private Stores Bulk Collections Action',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONS_TRANSFEROFFERS,
      label: 'Marketplace Private Stores Collections Transfer Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_ANYEXISTINGOFFERSINTHECOLLECTIONS,
      label:
        'Marketplace Private Stores Any Existing Offers In The Collections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_QUERYOFFERS,
      label: 'Marketplace Private Stores Query Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_QUERYUSEROFFERS,
      label: 'Marketplace Private Stores Query User Offers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_QUERYUSERRULES,
      label: 'Marketplace Private Stores Query User Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_COLLECTIONSTOSUBSCRIPTIONSMAPPING,
      label: 'Marketplace Private Stores Collections To Subscriptions Mapping',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_BILLINGACCOUNTS,
      label: 'Marketplace Private Stores Billing Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRIVATESTORES_QUERYAPPROVEDPLANS,
      label: 'Marketplace Private Stores Query Approved Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_LOCATIONS,
      label: 'Marketplace Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_LOCATIONS_EDGEZONES,
      label: 'Marketplace Locations Edge Zones',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_LOCATIONS_EDGEZONES_PRODUCTS,
      label: 'Marketplace Locations Edge Zones Products',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_MYSOLUTIONS,
      label: 'Marketplace Mysolutions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRODUCTS_REVIEWS,
      label: 'Marketplace Products Reviews',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRODUCTS_REVIEWS_COMMENTS,
      label: 'Marketplace Products Reviews Comments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRODUCTS_REVIEWS_HELPFUL,
      label: 'Marketplace Products Reviews Helpful',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACE_PRODUCTS_USERMETADATA,
      label: 'Marketplace Products Usermetadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACEORDERING_AGREEMENTS,
      label: 'MarketplaceOrdering Agreements',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACEORDERING_OPERATIONS,
      label: 'MarketplaceOrdering Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MARKETPLACEORDERING_OFFERTYPES,
      label: 'MarketplaceOrdering Offertypes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES,
      label: 'Media Mediaservices',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_ASSETS,
      label: 'Media Mediaservices Assets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_ASSETS_TRACKS,
      label: 'Media Mediaservices Assets Tracks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_ASSETS_TRACKS_OPERATIONSTATUSES,
      label: 'Media Mediaservices Assets Tracks Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_ASSETS_TRACKS_OPERATIONRESULTS,
      label: 'Media Mediaservices Assets Tracks Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_CONTENTKEYPOLICIES,
      label: 'Media Mediaservices Content Key Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_STREAMINGLOCATORS,
      label: 'Media Mediaservices Streaming Locators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_STREAMINGPOLICIES,
      label: 'Media Mediaservices Streaming Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_EVENTGRIDFILTERS,
      label: 'Media Mediaservices Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_TRANSFORMS,
      label: 'Media Mediaservices Transforms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_TRANSFORMS_JOBS,
      label: 'Media Mediaservices Transforms Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_STREAMINGENDPOINTS,
      label: 'Media Mediaservices Streaming Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_LIVEEVENTS,
      label: 'Media Mediaservices Live Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_LIVEEVENTS_LIVEOUTPUTS,
      label: 'Media Mediaservices Live Events Live Outputs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_STREAMINGENDPOINTOPERATIONS,
      label: 'Media Mediaservices Streaming Endpoint Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_LIVEEVENTOPERATIONS,
      label: 'Media Mediaservices Live Event Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_LIVEOUTPUTOPERATIONS,
      label: 'Media Mediaservices Live Output Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_STREAMINGENDPOINTS_OPERATIONLOCATIONS,
      label: 'Media Mediaservices Streamingendpoints Operationlocations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_LIVEEVENTS_OPERATIONLOCATIONS,
      label: 'Media Mediaservices Liveevents Operationlocations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_LIVEEVENTS_LIVEOUTPUTS_OPERATIONLOCATIONS,
      label: 'Media Mediaservices Liveevents Liveoutputs Operationlocations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'Media Mediaservices Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_PRIVATEENDPOINTCONNECTIONS,
      label: 'Media Mediaservices Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_PRIVATEENDPOINTCONNECTIONOPERATIONS,
      label: 'Media Mediaservices Private Endpoint Connection Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_LOCATIONS_MEDIASERVICESOPERATIONSTATUSES,
      label: 'Media Locations Media Services Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_LOCATIONS_MEDIASERVICESOPERATIONRESULTS,
      label: 'Media Locations Media Services Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_ASSETS_ASSETFILTERS,
      label: 'Media Mediaservices Assets Asset Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_MEDIASERVICES_ACCOUNTFILTERS,
      label: 'Media Mediaservices Account Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_OPERATIONS,
      label: 'Media Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_CHECKNAMEAVAILABILITY,
      label: 'Media Checknameavailability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_LOCATIONS,
      label: 'Media Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MEDIA_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Media Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_METAVERSE_LOCATIONS,
      label: 'Metaverse Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_METAVERSE_LOCATIONS_OPERATIONSTATUSES,
      label: 'Metaverse Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIGRATE_MIGRATEPROJECTS,
      label: 'Migrate Migrateprojects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIGRATE_ASSESSMENTPROJECTS,
      label: 'Migrate Assessment Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIGRATE_MOVECOLLECTIONS,
      label: 'Migrate Move Collections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIGRATE_OPERATIONS,
      label: 'Migrate Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIGRATE_LOCATIONS,
      label: 'Migrate Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIGRATE_LOCATIONS_RMSOPERATIONRESULTS,
      label: 'Migrate Locations Rms Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIGRATE_MODERNIZEPROJECTS,
      label: 'Migrate Modernize Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_LOCATIONS,
      label: 'Mission  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_LOCATIONS_OPERATIONSTATUSES,
      label: 'Mission  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_OPERATIONS,
      label: 'Mission  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_VIRTUALENCLAVES,
      label: 'Mission Virtual Enclaves',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_COMMUNITIES,
      label: 'Mission Communities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_VIRTUALENCLAVES_WORKLOADS,
      label: 'Mission Virtual Enclaves Workloads',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_CATALOGS,
      label: 'Mission Catalogs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_INTERNALCONNECTIONS,
      label: 'Mission Internal Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_VIRTUALENCLAVES_ENDPOINTS,
      label: 'Mission Virtual Enclaves Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_EXTERNALCONNECTIONS,
      label: 'Mission External Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_CHECKNAMEAVAILABILITY,
      label: 'Mission Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_VIRTUALENCLAVES_ENCLAVEENDPOINTS,
      label: 'Mission Virtual Enclaves Enclave Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_COMMUNITIES_COMMUNITYENDPOINTS,
      label: 'Mission Communities Community Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_ENCLAVECONNECTIONS,
      label: 'Mission Enclave Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MISSION_COMMUNITIES_TRANSITHUBS,
      label: 'Mission Communities Transit Hubs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIXEDREALITY_LOCATIONS,
      label: 'MixedReality Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIXEDREALITY_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'MixedReality Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIXEDREALITY_OPERATIONS,
      label: 'MixedReality Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIXEDREALITY_SPATIALANCHORSACCOUNTS,
      label: 'MixedReality Spatial Anchors Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIXEDREALITY_REMOTERENDERINGACCOUNTS,
      label: 'MixedReality Remote Rendering Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MIXEDREALITY_OBJECTANCHORSACCOUNTS,
      label: 'MixedReality Object Anchors Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MOBILENETWORK_LOCATIONS,
      label: 'MobileNetwork  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MOBILENETWORK_LOCATIONS_OPERATIONSTATUSES,
      label: 'MobileNetwork  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MOBILENETWORK_OPERATIONS,
      label: 'MobileNetwork  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MOBILENETWORK_PACKETCORECONTROLPLANEVERSIONS,
      label: 'MobileNetwork Packet Core Control Plane Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MOBILEPACKETCORE_LOCATIONS,
      label: 'MobilePacketCore  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MOBILEPACKETCORE_LOCATIONS_OPERATIONSTATUSES,
      label: 'MobilePacketCore  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MOBILEPACKETCORE_OPERATIONS,
      label: 'MobilePacketCore  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MODSIMWORKBENCH_LOCATIONS_OPERATIONSTATUSES,
      label: 'ModSimWorkbench  Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MODSIMWORKBENCH_LOCATIONS,
      label: 'ModSimWorkbench  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MODSIMWORKBENCH_OPERATIONS,
      label: 'ModSimWorkbench  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MONITOR_OPERATIONS,
      label: 'Monitor Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MONITOR_ACCOUNTS,
      label: 'Monitor Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MONITOR_LOCATIONS_LOCATIONOPERATIONSTATUSES,
      label: 'Monitor Locations Location Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MONITOR_LOCATIONS_OPERATIONRESULTS,
      label: 'Monitor Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MONITOR_LOCATIONS,
      label: 'Monitor Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MONITOR_LOCATIONS_OPERATIONSTATUSES,
      label: 'Monitor Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MYSQLDISCOVERY_LOCATIONS,
      label: 'MySQLDiscovery Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MYSQLDISCOVERY_LOCATIONS_OPERATIONSTATUSES,
      label: 'MySQLDiscovery Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_MYSQLDISCOVERY_OPERATIONS,
      label: 'MySQLDiscovery Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_NETAPPACCOUNTS,
      label: 'NetApp Net App Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_NETAPPACCOUNTS_SNAPSHOTPOLICIES,
      label: 'NetApp Net App Accounts Snapshot Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_NETAPPACCOUNTS_VOLUMEGROUPS,
      label: 'NetApp Net App Accounts Volume Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_NETAPPACCOUNTS_CAPACITYPOOLS,
      label: 'NetApp Net App Accounts Capacity Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_NETAPPACCOUNTS_CAPACITYPOOLS_VOLUMES,
      label: 'NetApp Net App Accounts Capacity Pools Volumes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_NETAPPACCOUNTS_CAPACITYPOOLS_VOLUMES_MOUNTTARGETS,
      label: 'NetApp Net App Accounts Capacity Pools Volumes Mount Targets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_NETAPPACCOUNTS_CAPACITYPOOLS_VOLUMES_SNAPSHOTS,
      label: 'NetApp Net App Accounts Capacity Pools Volumes Snapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS,
      label: 'NetApp Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'NetApp Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_CHECKFILEPATHAVAILABILITY,
      label: 'NetApp Locations Check File Path Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_OPERATIONS,
      label: 'NetApp Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_CHECKQUOTAAVAILABILITY,
      label: 'NetApp Locations Check Quota Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_QUERYNETWORKSIBLINGSET,
      label: 'NetApp Locations Query Network Sibling Set',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_UPDATENETWORKSIBLINGSET,
      label: 'NetApp Locations Update Network Sibling Set',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_REGIONINFO,
      label: 'NetApp Locations Region Info',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_REGIONINFOS,
      label: 'NetApp Locations Region Infos',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_QUOTALIMITS,
      label: 'NetApp Locations  Quota Limits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_CHECKINVENTORY,
      label: 'NetApp Locations  Check Inventory',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETAPP_LOCATIONS_OPERATIONRESULTS,
      label: 'NetApp Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKANALYTICS_LOCATIONS,
      label: 'NetworkAnalytics  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKANALYTICS_LOCATIONS_OPERATIONSTATUSES,
      label: 'NetworkAnalytics  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKANALYTICS_OPERATIONS,
      label: 'NetworkAnalytics  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKANALYTICS_REGISTEREDSUBSCRIPTIONS,
      label: 'NetworkAnalytics Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_LOCATIONS,
      label: 'NetworkCloud Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_LOCATIONS_OPERATIONSTATUSES,
      label: 'NetworkCloud Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_CLUSTERMANAGERS,
      label: 'NetworkCloud Cluster Managers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_RACKS,
      label: 'NetworkCloud Racks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_CLUSTERS,
      label: 'NetworkCloud Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_BAREMETALMACHINES,
      label: 'NetworkCloud Bare Metal Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_VIRTUALMACHINES,
      label: 'NetworkCloud Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_OPERATIONS,
      label: 'NetworkCloud Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_RACKSKUS,
      label: 'NetworkCloud Rack Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_CLOUDSERVICESNETWORKS,
      label: 'NetworkCloud Cloud Services Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_L2NETWORKS,
      label: 'NetworkCloud L2 Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_STORAGEAPPLIANCES,
      label: 'NetworkCloud Storage Appliances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_TRUNKEDNETWORKS,
      label: 'NetworkCloud Trunked Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_L3NETWORKS,
      label: 'NetworkCloud L3 Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_CLUSTERS_ADMISSIONS,
      label: 'NetworkCloud Clusters Admissions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_CLUSTERS_METRICSCONFIGURATIONS,
      label: 'NetworkCloud Clusters Metrics Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_VIRTUALMACHINES_CONSOLES,
      label: 'NetworkCloud Virtual Machines Consoles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_CLUSTERS_BAREMETALMACHINEKEYSETS,
      label: 'NetworkCloud Clusters Bare Metal Machine Key Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_CLUSTERS_BMCKEYSETS,
      label: 'NetworkCloud Clusters Bmc Key Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_VOLUMES,
      label: 'NetworkCloud Volumes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_REGISTEREDSUBSCRIPTIONS,
      label: 'NetworkCloud Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_KUBERNETESCLUSTERS,
      label: 'NetworkCloud Kubernetes Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKCLOUD_KUBERNETESCLUSTERS_AGENTPOOLS,
      label: 'NetworkCloud Kubernetes Clusters Agent Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_AZURETRAFFICCOLLECTORS,
      label: 'NetworkFunction Azure Traffic Collectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_AZURETRAFFICCOLLECTORS_COLLECTORPOLICIES,
      label: 'NetworkFunction Azure Traffic Collectors Collector Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_MESHVPNS,
      label: 'NetworkFunction Mesh Vpns',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_MESHVPNS_CONNECTIONPOLICIES,
      label: 'NetworkFunction Mesh Vpns Connection Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_MESHVPNS_PRIVATEENDPOINTCONNECTIONS,
      label: 'NetworkFunction Mesh Vpns Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_MESHVPNS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'NetworkFunction Mesh Vpns Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_OPERATIONS,
      label: 'NetworkFunction Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_LOCATIONS,
      label: 'NetworkFunction Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_LOCATIONS_NFVOPERATIONS,
      label: 'NetworkFunction Locations Nfv Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NETWORKFUNCTION_LOCATIONS_NFVOPERATIONRESULTS,
      label: 'NetworkFunction Locations Nfv Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NOTIFICATIONHUBS_NAMESPACES,
      label: 'NotificationHubs Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NOTIFICATIONHUBS_NAMESPACES_NOTIFICATIONHUBS,
      label: 'NotificationHubs Namespaces Notification Hubs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NOTIFICATIONHUBS_CHECKNAMESPACEAVAILABILITY,
      label: 'NotificationHubs Check Namespace Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NOTIFICATIONHUBS_CHECKNAMEAVAILABILITY,
      label: 'NotificationHubs Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NOTIFICATIONHUBS_OPERATIONS,
      label: 'NotificationHubs Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NUTANIX_OPERATIONS,
      label: 'Nutanix Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_NUTANIX_LOCATIONS,
      label: 'Nutanix Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OBJECTSTORE_OSNAMESPACES,
      label: 'ObjectStore Os Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_VMWARESITES,
      label: 'OffAzure  V Mware Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_HYPERVSITES,
      label: 'OffAzure  Hyper V Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_SERVERSITES,
      label: 'OffAzure  Server Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_IMPORTSITES,
      label: 'OffAzure  Import Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_MASTERSITES,
      label: 'OffAzure  Master Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_LOCATIONS,
      label: 'OffAzure Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_LOCATIONS_OPERATIONRESULTS,
      label: 'OffAzure Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURE_OPERATIONS,
      label: 'OffAzure Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_LOCATIONS,
      label: 'OffAzureSpringBoot Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_LOCATIONS_OPERATIONSTATUSES,
      label: 'OffAzureSpringBoot Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_SPRINGBOOTSITES,
      label: 'OffAzureSpringBoot Springbootsites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_SPRINGBOOTSITES_SPRINGBOOTSERVERS,
      label: 'OffAzureSpringBoot Springbootsites Springbootservers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_SPRINGBOOTSITES_SPRINGBOOTAPPS,
      label: 'OffAzureSpringBoot Springbootsites Springbootapps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_OPERATIONS,
      label: 'OffAzureSpringBoot Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_SPRINGBOOTSITES_SUMMARIES,
      label: 'OffAzureSpringBoot Springbootsites Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OFFAZURESPRINGBOOT_SPRINGBOOTSITES_ERRORSUMMARIES,
      label: 'OffAzureSpringBoot Springbootsites Errorsummaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_LOCATIONS,
      label: 'OpenEnergyPlatform  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_LOCATIONS_OPERATIONSTATUSES,
      label: 'OpenEnergyPlatform  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_ENERGYSERVICES,
      label: 'OpenEnergyPlatform Energy Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_CHECKNAMEAVAILABILITY,
      label: 'OpenEnergyPlatform Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_OPERATIONS,
      label: 'OpenEnergyPlatform  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_ENERGYSERVICES_PRIVATEENDPOINTCONNECTIONS,
      label: 'OpenEnergyPlatform Energy Services Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_ENERGYSERVICES_PRIVATELINKRESOURCES,
      label: 'OpenEnergyPlatform Energy Services Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENENERGYPLATFORM_ENERGYSERVICES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label:
        'OpenEnergyPlatform Energy Services Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENLOGISTICSPLATFORM_LOCATIONS,
      label: 'OpenLogisticsPlatform  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENLOGISTICSPLATFORM_LOCATIONS_OPERATIONSTATUSES,
      label: 'OpenLogisticsPlatform Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENLOGISTICSPLATFORM_OPERATIONS,
      label: 'OpenLogisticsPlatform Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENLOGISTICSPLATFORM_CHECKNAMEAVAILABILITY,
      label: 'OpenLogisticsPlatform Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENLOGISTICSPLATFORM_SHAREINVITES,
      label: 'OpenLogisticsPlatform Share Invites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPENLOGISTICSPLATFORM_APPLICATIONREGISTRATIONINVITES,
      label: 'OpenLogisticsPlatform Application Registration Invites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATORVOICEMAIL_OPERATIONS,
      label: 'OperatorVoicemail  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATORVOICEMAIL_LOCATIONS,
      label: 'OperatorVoicemail  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATORVOICEMAIL_LOCATIONS_OPERATIONSTATUSES,
      label: 'OperatorVoicemail  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_OPERATORVOICEMAIL_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'OperatorVoicemail  Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_LOCATIONS,
      label: 'OracleDiscovery Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_LOCATIONS_OPERATIONSTATUSES,
      label: 'OracleDiscovery Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_ORACLESITES,
      label: 'OracleDiscovery Oraclesites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_ORACLESITES_ORACLESERVERS,
      label: 'OracleDiscovery Oraclesites Oracleservers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_ORACLESITES_ORACLEDATABASES,
      label: 'OracleDiscovery Oraclesites Oracledatabases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_ORACLESITES_SUMMARIES,
      label: 'OracleDiscovery Oraclesites Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_ORACLESITES_ERRORSUMMARIES,
      label: 'OracleDiscovery Oraclesites Error Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORACLEDISCOVERY_OPERATIONS,
      label: 'OracleDiscovery Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_AVAILABLEGROUNDSTATIONS,
      label: 'Orbital Available Ground Stations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_CONTACTPROFILES,
      label: 'Orbital Contact Profiles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_SPACECRAFTS,
      label: 'Orbital Spacecrafts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_SPACECRAFTS_CONTACTS,
      label: 'Orbital Spacecrafts Contacts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_GROUNDSTATIONS,
      label: 'Orbital Ground Stations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_GLOBALCOMMUNICATIONSSITES,
      label: 'Orbital Global Communications Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_ORBITALGATEWAYS,
      label: 'Orbital Orbital Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_L2CONNECTIONS,
      label: 'Orbital L2 Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_L3CONNECTIONS,
      label: 'Orbital L3 Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_EDGESITES,
      label: 'Orbital Edge Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_OPERATIONS,
      label: 'Orbital Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_LOCATIONS,
      label: 'Orbital Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_ORBITAL_LOCATIONS_OPERATIONRESULTS,
      label: 'Orbital Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PARTNERMANAGEDCONSUMERRECURRENCE_RECURRENCES,
      label: 'PartnerManagedConsumerRecurrence Recurrences',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PARTNERMANAGEDCONSUMERRECURRENCE_OPERATIONS,
      label: 'PartnerManagedConsumerRecurrence Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PARTNERMANAGEDCONSUMERRECURRENCE_CHECKELIGIBILITY,
      label: 'PartnerManagedConsumerRecurrence Check Eligibility',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PARTNERMANAGEDCONSUMERRECURRENCE_OPERATIONSTATUSES,
      label: 'PartnerManagedConsumerRecurrence Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_PEERINGS,
      label: 'Peering Peerings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_PEERINGLOCATIONS,
      label: 'Peering Peering Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_LEGACYPEERINGS,
      label: 'Peering Legacy Peerings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_PEERASNS,
      label: 'Peering Peer Asns',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_PEERINGSERVICES,
      label: 'Peering Peering Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_PEERINGSERVICECOUNTRIES,
      label: 'Peering Peering Service Countries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_PEERINGSERVICELOCATIONS,
      label: 'Peering Peering Service Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_PEERINGSERVICEPROVIDERS,
      label: 'Peering Peering Service Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_CHECKSERVICEPROVIDERAVAILABILITY,
      label: 'Peering Check Service Provider Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_LOOKINGGLASS,
      label: 'Peering Looking Glass',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_CDNPEERINGPREFIXES,
      label: 'Peering Cdn Peering Prefixes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PEERING_OPERATIONS,
      label: 'Peering Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PKI_OPERATIONS,
      label: 'Pki  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PLAYFAB_LOCATIONS,
      label: 'PlayFab Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PLAYFAB_LOCATIONS_OPERATIONSTATUSES,
      label: 'PlayFab Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PLAYFAB_OPERATIONS,
      label: 'PlayFab Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_DASHBOARDS,
      label: 'Portal Dashboards',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_TENANTCONFIGURATIONS,
      label: 'Portal Tenantconfigurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_LISTTENANTCONFIGURATIONVIOLATIONS,
      label: 'Portal List Tenant Configuration Violations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_OPERATIONS,
      label: 'Portal Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_LOCATIONS,
      label: 'Portal Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_CONSOLES,
      label: 'Portal Consoles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_LOCATIONS_CONSOLES,
      label: 'Portal Locations Consoles',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_USERSETTINGS,
      label: 'Portal User Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PORTAL_LOCATIONS_USERSETTINGS,
      label: 'Portal Locations User Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBI_WORKSPACECOLLECTIONS,
      label: 'PowerBI Workspace Collections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBI_LOCATIONS,
      label: 'PowerBI Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBI_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'PowerBI Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBI_PRIVATELINKSERVICESFORPOWERBI,
      label: 'PowerBI Private Link Services For Power B I',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBI_PRIVATELINKSERVICESFORPOWERBI_OPERATIONRESULTS,
      label: 'PowerBI Private Link Services For Power B I Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBI_OPERATIONS,
      label: 'PowerBI Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBIDEDICATED_CAPACITIES,
      label: 'PowerBIDedicated Capacities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBIDEDICATED_AUTOSCALEVCORES,
      label: 'PowerBIDedicated Auto Scale V Cores',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBIDEDICATED_LOCATIONS,
      label: 'PowerBIDedicated Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBIDEDICATED_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'PowerBIDedicated Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBIDEDICATED_LOCATIONS_OPERATIONRESULTS,
      label: 'PowerBIDedicated Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBIDEDICATED_LOCATIONS_OPERATIONSTATUSES,
      label: 'PowerBIDedicated Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERBIDEDICATED_OPERATIONS,
      label: 'PowerBIDedicated Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERPLATFORM_OPERATIONS,
      label: 'PowerPlatform Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERPLATFORM_ENTERPRISEPOLICIES,
      label: 'PowerPlatform Enterprise Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERPLATFORM_ACCOUNTS,
      label: 'PowerPlatform Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERPLATFORM_LOCATIONS,
      label: 'PowerPlatform Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERPLATFORM_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'PowerPlatform Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_POWERPLATFORM_LOCATIONS_VALIDATEDELETEVIRTUALNETWORKORSUBNETS,
      label:
        'PowerPlatform Locations Validate Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROFESSIONALSERVICE_CHECKNAMEAVAILABILITY,
      label: 'ProfessionalService Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROFESSIONALSERVICE_ELIGIBILITYCHECK,
      label: 'ProfessionalService Eligibility Check',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROFESSIONALSERVICE_OPERATIONRESULTS,
      label: 'ProfessionalService Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROFESSIONALSERVICE_OPERATIONS,
      label: 'ProfessionalService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROFESSIONALSERVICE_RESOURCES,
      label: 'ProfessionalService Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROGRAMMABLECONNECTIVITY_OPERATIONS,
      label: 'ProgrammableConnectivity  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROGRAMMABLECONNECTIVITY_LOCATIONS,
      label: 'ProgrammableConnectivity  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROGRAMMABLECONNECTIVITY_LOCATIONS_OPERATIONSTATUSES,
      label: 'ProgrammableConnectivity  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROGRAMMABLECONNECTIVITY_GATEWAYS,
      label: 'ProgrammableConnectivity  Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROGRAMMABLECONNECTIVITY_OPENAPIGATEWAYS,
      label: 'ProgrammableConnectivity  Open Api Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROGRAMMABLECONNECTIVITY_OPENAPIGATEWAYOFFERINGS,
      label: 'ProgrammableConnectivity  Open Api Gateway Offerings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_PROVIDERREGISTRATIONS,
      label: 'ProviderHub Provider Registrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_OPERATIONSTATUSES,
      label: 'ProviderHub Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_PROVIDERREGISTRATIONS_RESOURCETYPEREGISTRATIONS,
      label: 'ProviderHub Provider Registrations Resource Type Registrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_PROVIDERREGISTRATIONS_DEFAULTROLLOUTS,
      label: 'ProviderHub Provider Registrations Default Rollouts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_PROVIDERREGISTRATIONS_CUSTOMROLLOUTS,
      label: 'ProviderHub Provider Registrations Custom Rollouts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_PROVIDERREGISTRATIONS_CHECKINMANIFEST,
      label: 'ProviderHub Provider Registrations Checkinmanifest',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_PROVIDERREGISTRATIONS_RESOURCEACTIONS,
      label: 'ProviderHub Provider Registrations Resource Actions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_AVAILABLEACCOUNTS,
      label: 'ProviderHub Available Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PROVIDERHUB_PROVIDERREGISTRATIONS_AUTHORIZEDAPPLICATIONS,
      label: 'ProviderHub Provider Registrations Authorized Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_ACCOUNTS,
      label: 'Purview Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_ACCOUNTS_KAFKACONFIGURATIONS,
      label: 'Purview Accounts Kafka Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_OPERATIONS,
      label: 'Purview Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_SETDEFAULTACCOUNT,
      label: 'Purview Set Default Account',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_REMOVEDEFAULTACCOUNT,
      label: 'Purview Remove Default Account',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_GETDEFAULTACCOUNT,
      label: 'Purview Get Default Account',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_CHECKNAMEAVAILABILITY,
      label: 'Purview Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_LOCATIONS,
      label: 'Purview Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_LOCATIONS_OPERATIONRESULTS,
      label: 'Purview Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_LOCATIONS_LISTFEATURES,
      label: 'Purview Locations List Features',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_LOCATIONS_USAGES,
      label: 'Purview Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_PURVIEW_POLICIES,
      label: 'Purview Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUANTUM_WORKSPACES,
      label: 'Quantum  Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUANTUM_OPERATIONS,
      label: 'Quantum  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUANTUM_LOCATIONS,
      label: 'Quantum  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUANTUM_LOCATIONS_OPERATIONSTATUSES,
      label: 'Quantum  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUANTUM_LOCATIONS_OFFERINGS,
      label: 'Quantum Locations Offerings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUANTUM_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'Quantum  Locations  Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_USAGES,
      label: 'Quota Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_QUOTAS,
      label: 'Quota Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_QUOTAREQUESTS,
      label: 'Quota Quota Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_OPERATIONSSTATUS,
      label: 'Quota Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_OPERATIONS,
      label: 'Quota Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS,
      label: 'Quota Group Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_GROUPQUOTALIMITS,
      label: 'Quota Group Quotas Group Quota Limits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_SUBSCRIPTIONS,
      label: 'Quota Group Quotas Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_GROUPQUOTAREQUESTS,
      label: 'Quota Group Quotas Group Quota Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_QUOTAALLOCATIONS,
      label: 'Quota Group Quotas Quota Allocations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_QUOTAALLOCATIONREQUESTS,
      label: 'Quota Group Quotas Quota Allocation Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_GROUPQUOTAOPERATIONSSTATUS,
      label: 'Quota Group Quotas Group Quota Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_SUBSCRIPTIONREQUESTS,
      label: 'Quota Group Quotas Subscription Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_QUOTA_GROUPQUOTAS_QUOTAALLOCATIONOPERATIONSSTATUS,
      label: 'Quota Group Quotas Quota Allocation Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOMMENDATIONSSERVICE_LOCATIONS,
      label: 'RecommendationsService Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOMMENDATIONSSERVICE_LOCATIONS_OPERATIONSTATUSES,
      label: 'RecommendationsService Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOMMENDATIONSSERVICE_ACCOUNTS,
      label: 'RecommendationsService Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOMMENDATIONSSERVICE_ACCOUNTS_MODELING,
      label: 'RecommendationsService Accounts Modeling',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOMMENDATIONSSERVICE_ACCOUNTS_SERVICEENDPOINTS,
      label: 'RecommendationsService Accounts Service Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOMMENDATIONSSERVICE_OPERATIONS,
      label: 'RecommendationsService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOMMENDATIONSSERVICE_CHECKNAMEAVAILABILITY,
      label: 'RecommendationsService Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_VAULTS,
      label: 'RecoveryServices Vaults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_OPERATIONS,
      label: 'RecoveryServices Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS,
      label: 'RecoveryServices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPSTATUS,
      label: 'RecoveryServices Locations Backup Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'RecoveryServices Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_ALLOCATEDSTAMP,
      label: 'RecoveryServices Locations Allocated Stamp',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_ALLOCATESTAMP,
      label: 'RecoveryServices Locations Allocate Stamp',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPVALIDATEFEATURES,
      label: 'RecoveryServices Locations Backup Validate Features',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPPREVALIDATEPROTECTION,
      label: 'RecoveryServices Locations Backup Pre Validate Protection',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPCRRJOBS,
      label: 'RecoveryServices Locations Backup Crr Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPCRRJOB,
      label: 'RecoveryServices Locations Backup Crr Job',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPAADPROPERTIES,
      label: 'RecoveryServices Locations Backup Aad Properties',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPCROSSREGIONRESTORE,
      label: 'RecoveryServices Locations Backup Cross Region Restore',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPCRROPERATIONRESULTS,
      label: 'RecoveryServices Locations Backup Crr Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_BACKUPCRROPERATIONSSTATUS,
      label: 'RecoveryServices Locations Backup Crr Operations Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_BACKUPPROTECTEDITEMS,
      label: 'RecoveryServices Backup Protected Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_REPLICATIONELIGIBILITYRESULTS,
      label: 'RecoveryServices Replication Eligibility Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RECOVERYSERVICES_LOCATIONS_CAPABILITIES,
      label: 'RecoveryServices Locations Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_REDHATOPENSHIFT_LOCATIONS,
      label: 'RedHatOpenShift Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_REDHATOPENSHIFT_LOCATIONS_OPERATIONRESULTS,
      label: 'RedHatOpenShift Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_REDHATOPENSHIFT_LOCATIONS_OPERATIONSSTATUS,
      label: 'RedHatOpenShift Locations Operationsstatus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_REDHATOPENSHIFT_OPENSHIFTCLUSTERS,
      label: 'RedHatOpenShift  Open Shift Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_REDHATOPENSHIFT_OPERATIONS,
      label: 'RedHatOpenShift Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_REDHATOPENSHIFT_LOCATIONS_OPENSHIFTVERSIONS,
      label: 'RedHatOpenShift Locations Openshiftversions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES,
      label: 'Relay Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES_AUTHORIZATIONRULES,
      label: 'Relay Namespaces Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES_PRIVATEENDPOINTCONNECTIONS,
      label: 'Relay Namespaces Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'Relay Namespaces Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES_HYBRIDCONNECTIONS,
      label: 'Relay Namespaces Hybridconnections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES_HYBRIDCONNECTIONS_AUTHORIZATIONRULES,
      label: 'Relay Namespaces Hybridconnections Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES_WCFRELAYS,
      label: 'Relay Namespaces Wcfrelays',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_NAMESPACES_WCFRELAYS_AUTHORIZATIONRULES,
      label: 'Relay Namespaces Wcfrelays Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_CHECKNAMEAVAILABILITY,
      label: 'Relay Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_OPERATIONS,
      label: 'Relay Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_LOCATIONS,
      label: 'Relay Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RELAY_LOCATIONS_NAMESPACEOPERATIONRESULTS,
      label: 'Relay Locations Namespace Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCECONNECTOR_LOCATIONS,
      label: 'ResourceConnector Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCECONNECTOR_APPLIANCES,
      label: 'ResourceConnector Appliances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCECONNECTOR_LOCATIONS_OPERATIONSSTATUS,
      label: 'ResourceConnector Locations Operationsstatus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCECONNECTOR_LOCATIONS_OPERATIONRESULTS,
      label: 'ResourceConnector Locations Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCECONNECTOR_OPERATIONS,
      label: 'ResourceConnector Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCECONNECTOR_TELEMETRYCONFIG,
      label: 'ResourceConnector Telemetryconfig',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_RESOURCES,
      label: 'ResourceGraph Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_RESOURCESHISTORY,
      label: 'ResourceGraph Resources History',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_RESOURCECHANGES,
      label: 'ResourceGraph Resource Changes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_RESOURCECHANGEDETAILS,
      label: 'ResourceGraph Resource Change Details',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_OPERATIONS,
      label: 'ResourceGraph Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_SUBSCRIPTIONSSTATUS,
      label: 'ResourceGraph Subscriptions Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_QUERIES,
      label: 'ResourceGraph Queries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCEGRAPH_GENERATEQUERY,
      label: 'ResourceGraph Generate Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCENOTIFICATIONS_EVENTGRIDFILTERS,
      label: 'ResourceNotifications Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCENOTIFICATIONS_OPERATIONS,
      label: 'ResourceNotifications Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_DEPLOYMENTSCRIPTS,
      label: 'Resources Deployment Scripts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_DEPLOYMENTSCRIPTS_LOGS,
      label: 'Resources Deployment Scripts Logs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_LOCATIONS_DEPLOYMENTSCRIPTOPERATIONRESULTS,
      label: 'Resources Locations Deployment Script Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_TEMPLATESPECS,
      label: 'Resources Template Specs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_TEMPLATESPECS_VERSIONS,
      label: 'Resources Template Specs Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_BUILTINTEMPLATESPECS,
      label: 'Resources Built In Template Specs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_BUILTINTEMPLATESPECS_VERSIONS,
      label: 'Resources Built In Template Specs Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_DEPLOYMENTSTACKS,
      label: 'Resources Deployment Stacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_LOCATIONS_DEPLOYMENTSTACKOPERATIONSTATUS,
      label: 'Resources Locations Deployment Stack Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_MOBOBROKERS,
      label: 'Resources Mobobrokers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_TENANTS,
      label: 'Resources Tenants',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_LOCATIONS,
      label: 'Resources Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_OPERATIONRESULTS,
      label: 'Resources Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_NOTIFYRESOURCEJOBS,
      label: 'Resources Notify Resource Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_TAGS,
      label: 'Resources Tags',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_CHECKPOLICYCOMPLIANCE,
      label: 'Resources Check Policy Compliance',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_PROVIDERS,
      label: 'Resources Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_CHECKRESOURCENAME,
      label: 'Resources Checkresourcename',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_CALCULATETEMPLATEHASH,
      label: 'Resources Calculate Template Hash',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_RESOURCES,
      label: 'Resources Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS,
      label: 'Resources Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_RESOURCES,
      label: 'Resources Subscriptions Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_PROVIDERS,
      label: 'Resources Subscriptions Providers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_OPERATIONRESULTS,
      label: 'Resources Subscriptions Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_RESOURCEGROUPS,
      label: 'Resources Resource Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_RESOURCEGROUPS,
      label: 'Resources Subscriptions Resource Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_RESOURCEGROUPS_RESOURCES,
      label: 'Resources Subscriptions Resourcegroups Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_LOCATIONS,
      label: 'Resources Subscriptions Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_TAGNAMES,
      label: 'Resources Subscriptions Tagnames',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SUBSCRIPTIONS_TAGNAMES_TAGVALUES,
      label: 'Resources Subscriptions Tag Names Tag Values',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_DEPLOYMENTS,
      label: 'Resources Deployments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_DEPLOYMENTS_OPERATIONS,
      label: 'Resources Deployments Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_VALIDATERESOURCES,
      label: 'Resources Validate Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_LINKS,
      label: 'Resources Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_OPERATIONS,
      label: 'Resources Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_BULKDELETE,
      label: 'Resources Bulk Delete',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_CHANGES,
      label: 'Resources Changes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_RESOURCES_SNAPSHOTS,
      label: 'Resources Snapshots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_OPERATIONSTATUSES,
      label: 'SaaSHub Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_CLOUDSERVICES,
      label: 'SaaSHub Cloud Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_OPERATIONS,
      label: 'SaaSHub Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_REGISTEREDSUBSCRIPTIONS,
      label: 'SaaSHub Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_CHECKNAMEAVAILABILITY,
      label: 'SaaSHub Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_CANCREATE,
      label: 'SaaSHub Can Create',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_LOCATIONS,
      label: 'SaaSHub Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SAASHUB_LOCATIONS_OPERATIONSTATUSES,
      label: 'SaaSHub Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCOM_LOCATIONS_OPERATIONSTATUSES,
      label: 'Scom Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCOM_OPERATIONS,
      label: 'Scom Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCOM_LOCATIONS,
      label: 'Scom Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCOM_MANAGEDINSTANCES,
      label: 'Scom Managed Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCOM_MANAGEDINSTANCES_MONITOREDRESOURCES,
      label: 'Scom Managed Instances Monitored Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCOM_MANAGEDINSTANCES_MANAGEDGATEWAYS,
      label: 'Scom Managed Instances Managed Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_LOCATIONS,
      label: 'ScVmm Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_LOCATIONS_OPERATIONSTATUSES,
      label: 'ScVmm  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_OPERATIONS,
      label: 'ScVmm Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VMMSERVERS,
      label: 'ScVmm  V M M Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_CLOUDS,
      label: 'ScVmm  Clouds',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VIRTUALNETWORKS,
      label: 'ScVmm  Virtual Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VIRTUALMACHINETEMPLATES,
      label: 'ScVmm  Virtual Machine Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VIRTUALMACHINES,
      label: 'ScVmm  Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_AVAILABILITYSETS,
      label: 'ScVmm  Availability Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VMMSERVERS_INVENTORYITEMS,
      label: 'ScVmm  V M M Servers  Inventory Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VIRTUALMACHINES_HYBRIDIDENTITYMETADATA,
      label: 'ScVmm  Virtual Machines  Hybrid Identity Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VIRTUALMACHINES_GUESTAGENTS,
      label: 'ScVmm  Virtual Machines  Guest Agents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VIRTUALMACHINES_EXTENSIONS,
      label: 'ScVmm  Virtual Machines  Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SCVMM_VIRTUALMACHINEINSTANCES,
      label: 'ScVmm  Virtual Machine Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_SEARCHSERVICES,
      label: 'Search Search Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_CHECKSERVICENAMEAVAILABILITY,
      label: 'Search Check Service Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_CHECKNAMEAVAILABILITY,
      label: 'Search Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_RESOURCEHEALTHMETADATA,
      label: 'Search Resource Health Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_OPERATIONS,
      label: 'Search Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_LOCATIONS,
      label: 'Search Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'Search Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_LOCATIONS_USAGES,
      label: 'Search Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SEARCH_LOCATIONS_OPERATIONRESULTS,
      label: 'Search Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDETONATION_CHAMBERS,
      label: 'SecurityDetonation Chambers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDETONATION_OPERATIONS,
      label: 'SecurityDetonation Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDETONATION_OPERATIONRESULTS,
      label: 'SecurityDetonation Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDETONATION_CHECKNAMEAVAILABILITY,
      label: 'SecurityDetonation Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_LOCATIONS,
      label: 'SecurityDevOps  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_LOCATIONS_OPERATIONSTATUSES,
      label: 'SecurityDevOps  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITHUBCONNECTORS,
      label: 'SecurityDevOps Git Hub Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_AZUREDEVOPSCONNECTORS,
      label: 'SecurityDevOps Azure Dev Ops Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_AZUREDEVOPSCONNECTORS_ORGS,
      label: 'SecurityDevOps Azure Dev Ops Connectors Orgs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITHUBCONNECTORS_OWNERS,
      label: 'SecurityDevOps Git Hub Connectors Owners',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_AZUREDEVOPSCONNECTORS_ORGS_PROJECTS,
      label: 'SecurityDevOps Azure Dev Ops Connectors Orgs Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITHUBCONNECTORS_OWNERS_REPOS,
      label: 'SecurityDevOps Git Hub Connectors Owners Repos',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_AZUREDEVOPSCONNECTORS_ORGS_PROJECTS_REPOS,
      label: 'SecurityDevOps Azure Dev Ops Connectors Orgs Projects Repos',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_OPERATIONS,
      label: 'SecurityDevOps  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITHUBCONNECTORS_STATS,
      label: 'SecurityDevOps Git Hub Connectors Stats',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITHUBCONNECTORS_REPOS,
      label: 'SecurityDevOps Git Hub Connectors Repos',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_AZUREDEVOPSCONNECTORS_STATS,
      label: 'SecurityDevOps Azure Dev Ops Connectors Stats',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_AZUREDEVOPSCONNECTORS_REPOS,
      label: 'SecurityDevOps Azure Dev Ops Connectors Repos',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITLABCONNECTORS,
      label: 'SecurityDevOps Git Lab Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITHUBCONNECTORS_GITHUBINSTALLATIONS,
      label: 'SecurityDevOps Git Hub Connectors Git Hub Installations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITHUBCONNECTORS_GITHUBINSTALLATIONS_GITHUBREPOSITORIES,
      label:
        'SecurityDevOps Git Hub Connectors Git Hub Installations Git Hub Repositories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITLABCONNECTORS_GROUPS,
      label: 'SecurityDevOps Git Lab Connectors Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITLABCONNECTORS_PROJECTS,
      label: 'SecurityDevOps Git Lab Connectors Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITLABCONNECTORS_STATS,
      label: 'SecurityDevOps Git Lab Connectors Stats',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYDEVOPS_GITLABCONNECTORS_GROUPS_PROJECTS,
      label: 'SecurityDevOps Git Lab Connectors Groups Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_OPERATIONS,
      label: 'SecurityInsights Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_ALERTRULES,
      label: 'SecurityInsights Alert Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_ALERTRULETEMPLATES,
      label: 'SecurityInsights Alert Rule Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_TRIGGEREDANALYTICSRULERUNS,
      label: 'SecurityInsights Triggered Analytics Rule Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_CASES,
      label: 'SecurityInsights Cases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_BOOKMARKS,
      label: 'SecurityInsights Bookmarks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_DATACONNECTORS,
      label: 'SecurityInsights Data Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_DATACONNECTORDEFINITIONS,
      label: 'SecurityInsights Data Connector Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_DATACONNECTORSCHECKREQUIREMENTS,
      label: 'SecurityInsights Data Connectors Check Requirements',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_ENRICHMENT,
      label: 'SecurityInsights Enrichment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_FILEIMPORTS,
      label: 'SecurityInsights File Imports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_ENTITIES,
      label: 'SecurityInsights Entities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_INCIDENTS,
      label: 'SecurityInsights Incidents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_OFFICECONSENTS,
      label: 'SecurityInsights Office Consents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_SETTINGS,
      label: 'SecurityInsights Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_AGGREGATIONS,
      label: 'SecurityInsights Aggregations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_ENTITYQUERIES,
      label: 'SecurityInsights Entity Queries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_ENTITYQUERYTEMPLATES,
      label: 'SecurityInsights Entity Query Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_THREATINTELLIGENCE,
      label: 'SecurityInsights Threat Intelligence',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_AUTOMATIONRULES,
      label: 'SecurityInsights Automation Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_SOURCECONTROLS,
      label: 'SecurityInsights Source Controls',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_EXPORTCONNECTIONS,
      label: 'SecurityInsights Export Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_LISTREPOSITORIES,
      label: 'SecurityInsights Listrepositories',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_WATCHLISTS,
      label: 'SecurityInsights Watchlists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_CONFIDENTIALWATCHLISTS,
      label: 'SecurityInsights Confidential Watchlists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_HUNTSESSIONS,
      label: 'SecurityInsights Huntsessions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_DYNAMICSUMMARIES,
      label: 'SecurityInsights Dynamic Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_HUNTS,
      label: 'SecurityInsights Hunts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_ONBOARDINGSTATES,
      label: 'SecurityInsights Onboarding States',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_METADATA,
      label: 'SecurityInsights Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_CONTENTPACKAGES,
      label: 'SecurityInsights Content Packages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_CONTENTTEMPLATES,
      label: 'SecurityInsights Content Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_CONTENTPRODUCTPACKAGES,
      label: 'SecurityInsights Content Product Packages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_CONTENTPRODUCTTEMPLATES,
      label: 'SecurityInsights Content Product Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_MITRECOVERAGERECORDS,
      label: 'SecurityInsights  Mitre Coverage Records',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_OVERVIEW,
      label: 'SecurityInsights Overview',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_RECOMMENDATIONS,
      label: 'SecurityInsights Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_BILLINGSTATISTICS,
      label: 'SecurityInsights Billing Statistics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_WORKSPACEMANAGERCONFIGURATIONS,
      label: 'SecurityInsights Workspace Manager Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_WORKSPACEMANAGERMEMBERS,
      label: 'SecurityInsights Workspace Manager Members',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_WORKSPACEMANAGERGROUPS,
      label: 'SecurityInsights Workspace Manager Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_WORKSPACEMANAGERASSIGNMENTS,
      label: 'SecurityInsights Workspace Manager Assignments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SECURITYINSIGHTS_SECURITYMLANALYTICSSETTINGS,
      label: 'SecurityInsights Security M L Analytics Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERIALCONSOLE_CONSOLESERVICES,
      label: 'SerialConsole Console Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERIALCONSOLE_SERIALPORTS,
      label: 'SerialConsole Serial Ports',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERIALCONSOLE_LOCATIONS,
      label: 'SerialConsole Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERIALCONSOLE_LOCATIONS_CONSOLESERVICES,
      label: 'SerialConsole Locations Console Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERIALCONSOLE_OPERATIONS,
      label: 'SerialConsole Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES,
      label: 'ServiceBus Namespaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_AUTHORIZATIONRULES,
      label: 'ServiceBus Namespaces Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_NETWORKRULESETS,
      label: 'ServiceBus Namespaces Networkrulesets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_PRIVATEENDPOINTCONNECTIONS,
      label: 'ServiceBus Namespaces Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_PRIVATEENDPOINTCONNECTIONPROXIES,
      label: 'ServiceBus Namespaces Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_QUEUES,
      label: 'ServiceBus Namespaces Queues',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_QUEUES_AUTHORIZATIONRULES,
      label: 'ServiceBus Namespaces Queues Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_TOPICS,
      label: 'ServiceBus Namespaces Topics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_TOPICS_AUTHORIZATIONRULES,
      label: 'ServiceBus Namespaces Topics Authorizationrules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_TOPICS_SUBSCRIPTIONS,
      label: 'ServiceBus Namespaces Topics Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_TOPICS_SUBSCRIPTIONS_RULES,
      label: 'ServiceBus Namespaces Topics Subscriptions Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_CHECKNAMESPACEAVAILABILITY,
      label: 'ServiceBus Check Namespace Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_CHECKNAMEAVAILABILITY,
      label: 'ServiceBus Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_SKU,
      label: 'ServiceBus Sku',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_PREMIUMMESSAGINGREGIONS,
      label: 'ServiceBus Premium Messaging Regions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_OPERATIONS,
      label: 'ServiceBus Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_EVENTGRIDFILTERS,
      label: 'ServiceBus Namespaces Eventgridfilters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_DISASTERRECOVERYCONFIGS,
      label: 'ServiceBus Namespaces Disasterrecoveryconfigs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_MIGRATIONCONFIGURATIONS,
      label: 'ServiceBus Namespaces Migration Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_NAMESPACES_DISASTERRECOVERYCONFIGS_CHECKNAMEAVAILABILITY,
      label:
        'ServiceBus Namespaces Disasterrecoveryconfigs Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_LOCATIONS,
      label: 'ServiceBus Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_LOCATIONS_OPERATIONSTATUS,
      label: 'ServiceBus Locations Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_LOCATIONS_NAMESPACEOPERATIONRESULTS,
      label: 'ServiceBus Locations Namespace Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEBUS_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'ServiceBus Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_CLUSTERS,
      label: 'ServiceFabric Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_CLUSTERS_APPLICATIONS,
      label: 'ServiceFabric Clusters Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_CLUSTERS_APPLICATIONTYPES,
      label: 'ServiceFabric Clusters Application Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_CLUSTERS_APPLICATIONTYPES_VERSIONS,
      label: 'ServiceFabric Clusters Application Types Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_CLUSTERS_APPLICATIONS_SERVICES,
      label: 'ServiceFabric Clusters Applications Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS,
      label: 'ServiceFabric Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_CLUSTERVERSIONS,
      label: 'ServiceFabric Locations Cluster Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_ENVIRONMENTS,
      label: 'ServiceFabric Locations Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_OPERATIONS,
      label: 'ServiceFabric Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_OPERATIONRESULTS,
      label: 'ServiceFabric Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_UNSUPPORTEDVMSIZES,
      label: 'ServiceFabric Locations Unsupported V M Sizes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_OPERATIONS,
      label: 'ServiceFabric Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_MANAGEDCLUSTERS,
      label: 'ServiceFabric Managedclusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_MANAGEDCLUSTERS_NODETYPES,
      label: 'ServiceFabric Managedclusters Nodetypes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_MANAGEDCLUSTERS_APPLICATIONTYPES,
      label: 'ServiceFabric Managedclusters Application Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_MANAGEDCLUSTERS_APPLICATIONTYPES_VERSIONS,
      label: 'ServiceFabric Managedclusters Application Types Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_MANAGEDCLUSTERS_APPLICATIONS,
      label: 'ServiceFabric Managedclusters Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_MANAGEDCLUSTERS_APPLICATIONS_SERVICES,
      label: 'ServiceFabric Managedclusters Applications Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_MANAGEDCLUSTEROPERATIONS,
      label: 'ServiceFabric Locations Managed Cluster Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_MANAGEDCLUSTEROPERATIONRESULTS,
      label: 'ServiceFabric Locations Managed Cluster Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_MANAGEDCLUSTERVERSIONS,
      label: 'ServiceFabric Locations Managed Cluster Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_ENVIRONMENTS_MANAGEDCLUSTERVERSIONS,
      label: 'ServiceFabric Locations Environments Managed Cluster Versions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRIC_LOCATIONS_MANAGEDUNSUPPORTEDVMSIZES,
      label: 'ServiceFabric Locations Managed Unsupported V M Sizes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_APPLICATIONS,
      label: 'ServiceFabricMesh Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_NETWORKS,
      label: 'ServiceFabricMesh Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_VOLUMES,
      label: 'ServiceFabricMesh Volumes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_SECRETS,
      label: 'ServiceFabricMesh Secrets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_GATEWAYS,
      label: 'ServiceFabricMesh Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_LOCATIONS,
      label: 'ServiceFabricMesh Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_LOCATIONS_APPLICATIONOPERATIONS,
      label: 'ServiceFabricMesh Locations Application Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_LOCATIONS_NETWORKOPERATIONS,
      label: 'ServiceFabricMesh Locations Network Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_LOCATIONS_VOLUMEOPERATIONS,
      label: 'ServiceFabricMesh Locations Volume Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_LOCATIONS_GATEWAYOPERATIONS,
      label: 'ServiceFabricMesh Locations Gateway Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_LOCATIONS_SECRETOPERATIONS,
      label: 'ServiceFabricMesh Locations Secret Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICEFABRICMESH_OPERATIONS,
      label: 'ServiceFabricMesh Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_LOCATIONS,
      label: 'ServiceLinker Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_LOCATIONS_OPERATIONSTATUSES,
      label: 'ServiceLinker Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_OPERATIONS,
      label: 'ServiceLinker Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_LINKERS,
      label: 'ServiceLinker Linkers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_DRYRUNS,
      label: 'ServiceLinker Dryruns',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_LOCATIONS_CONNECTORS,
      label: 'ServiceLinker Locations Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_LOCATIONS_DRYRUNS,
      label: 'ServiceLinker Locations Dryruns',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_CONFIGURATIONNAMES,
      label: 'ServiceLinker Configuration Names',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICELINKER_DAPRCONFIGURATIONS,
      label: 'ServiceLinker Dapr Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICENETWORKING_TRAFFICCONTROLLERS,
      label: 'ServiceNetworking Traffic Controllers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICENETWORKING_TRAFFICCONTROLLERS_FRONTENDS,
      label: 'ServiceNetworking Traffic Controllers Frontends',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICENETWORKING_TRAFFICCONTROLLERS_ASSOCIATIONS,
      label: 'ServiceNetworking Traffic Controllers Associations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICENETWORKING_OPERATIONS,
      label: 'ServiceNetworking Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICENETWORKING_LOCATIONS,
      label: 'ServiceNetworking Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICENETWORKING_LOCATIONS_OPERATIONS,
      label: 'ServiceNetworking Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICENETWORKING_LOCATIONS_OPERATIONRESULTS,
      label: 'ServiceNetworking Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICESHUB_CONNECTORS,
      label: 'ServicesHub Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICESHUB_WORKSPACES,
      label: 'ServicesHub Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICESHUB_SUPPORTOFFERINGENTITLEMENT,
      label: 'ServicesHub Support Offering Entitlement',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICESHUB_OPERATIONS,
      label: 'ServicesHub Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SERVICESHUB_GETRECOMMENDATIONSCONTENT,
      label: 'ServicesHub Get Recommendations Content',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_SIGNALR,
      label: 'SignalRService  Signal R',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_WEBPUBSUB,
      label: 'SignalRService  Web Pub Sub',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_SIGNALR_REPLICAS,
      label: 'SignalRService  Signal R Replicas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_WEBPUBSUB_REPLICAS,
      label: 'SignalRService  Web Pub Sub Replicas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_LOCATIONS,
      label: 'SignalRService Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_LOCATIONS_OPERATIONRESULTS,
      label: 'SignalRService Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_LOCATIONS_OPERATIONSTATUSES,
      label: 'SignalRService Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_OPERATIONS,
      label: 'SignalRService Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'SignalRService Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_LOCATIONS_USAGES,
      label: 'SignalRService Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SIGNALRSERVICE_SIGNALR_EVENTGRIDFILTERS,
      label: 'SignalRService  Signal R Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS,
      label: 'Singularity Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS_STORAGECONTAINERS,
      label: 'Singularity Accounts Storage Containers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS_NETWORKS,
      label: 'Singularity Accounts Networks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS_SECRETS,
      label: 'Singularity Accounts Secrets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS_ACCOUNTQUOTAPOLICIES,
      label: 'Singularity Accounts Account Quota Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS_GROUPPOLICIES,
      label: 'Singularity Accounts Group Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS_JOBS,
      label: 'Singularity Accounts Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_ACCOUNTS_MODELS,
      label: 'Singularity Accounts Models',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_LOCATIONS,
      label: 'Singularity Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_LOCATIONS_INSTANCETYPESERIES,
      label: 'Singularity Locations Instance Type Series',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_LOCATIONS_INSTANCETYPESERIES_INSTANCETYPES,
      label: 'Singularity Locations Instance Type Series Instance Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_LOCATIONS_OPERATIONRESULTS,
      label: 'Singularity Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_LOCATIONS_OPERATIONSTATUS,
      label: 'Singularity Locations Operation Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_OPERATIONS,
      label: 'Singularity Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_IMAGES,
      label: 'Singularity Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SINGULARITY_QUOTAS,
      label: 'Singularity Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOFTWAREPLAN_HYBRIDUSEBENEFITS,
      label: 'SoftwarePlan Hybrid Use Benefits',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOFTWAREPLAN_OPERATIONS,
      label: 'SoftwarePlan Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOLUTIONS_APPLICATIONS,
      label: 'Solutions Applications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOLUTIONS_APPLICATIONDEFINITIONS,
      label: 'Solutions Application Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOLUTIONS_LOCATIONS,
      label: 'Solutions Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOLUTIONS_JITREQUESTS,
      label: 'Solutions Jit Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOLUTIONS_LOCATIONS_OPERATIONSTATUSES,
      label: 'Solutions Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOLUTIONS_OPERATIONS,
      label: 'Solutions  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOVEREIGN_LOCATIONS,
      label: 'Sovereign  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOVEREIGN_LOCATIONS_OPERATIONSTATUSES,
      label: 'Sovereign  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOVEREIGN_LANDINGZONECONFIGURATIONS,
      label: 'Sovereign Landing Zone Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOVEREIGN_LANDINGZONEREGISTRATIONS,
      label: 'Sovereign Landing Zone Registrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOVEREIGN_OPERATIONS,
      label: 'Sovereign  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SOVEREIGN_CHECKNAMEAVAILABILITY,
      label: 'Sovereign Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_OPERATIONS,
      label: 'Sql Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS,
      label: 'Sql Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_CAPABILITIES,
      label: 'Sql Locations Capabilities',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DATABASEAZUREASYNCOPERATION,
      label: 'Sql Locations Database Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DATABASEOPERATIONRESULTS,
      label: 'Sql Locations Database Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DATABASEENCRYPTIONPROTECTORREVALIDATEAZUREASYNCOPERATION,
      label:
        'Sql Locations Database Encryption Protector Revalidate Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DATABASEENCRYPTIONPROTECTORREVALIDATEOPERATIONRESULTS,
      label:
        'Sql Locations Database Encryption Protector Revalidate Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DATABASEENCRYPTIONPROTECTORREVERTAZUREASYNCOPERATION,
      label:
        'Sql Locations Database Encryption Protector Revert Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DATABASEENCRYPTIONPROTECTORREVERTOPERATIONRESULTS,
      label:
        'Sql Locations Database Encryption Protector Revert Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERKEYAZUREASYNCOPERATION,
      label: 'Sql Locations Server Key Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERKEYOPERATIONRESULTS,
      label: 'Sql Locations Server Key Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_KEYS,
      label: 'Sql Servers Keys',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ENCRYPTIONPROTECTOR,
      label: 'Sql Servers Encryption Protector',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ENCRYPTIONPROTECTOROPERATIONRESULTS,
      label: 'Sql Locations Encryption Protector Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ENCRYPTIONPROTECTORAZUREASYNCOPERATION,
      label: 'Sql Locations Encryption Protector Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_EXTERNALPOLICYBASEDAUTHORIZATIONSAZUREASYCOPERATION,
      label:
        'Sql Locations External Policy Based Authorizations Azure Asyc Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_EXTERNALPOLICYBASEDAUTHORIZATIONSOPERATIONRESULTS,
      label:
        'Sql Locations External Policy Based Authorizations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_REFRESHEXTERNALGOVERNANCESTATUSOPERATIONRESULTS,
      label:
        'Sql Locations Refresh External Governance Status Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_REFRESHEXTERNALGOVERNANCESTATUSAZUREASYNCOPERATION,
      label:
        'Sql Locations Refresh External Governance Status Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_REFRESHEXTERNALGOVERNANCESTATUSMIOPERATIONRESULTS,
      label:
        'Sql Locations Refresh External Governance Status M I Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_REFRESHEXTERNALGOVERNANCESTATUSMIAZUREASYNCOPERATION,
      label:
        'Sql Locations Refresh External Governance Status M I Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEKEYAZUREASYNCOPERATION,
      label: 'Sql Locations Managed Instance Key Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEKEYOPERATIONRESULTS,
      label: 'Sql Locations Managed Instance Key Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEENCRYPTIONPROTECTOROPERATIONRESULTS,
      label:
        'Sql Locations Managed Instance Encryption Protector Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEENCRYPTIONPROTECTORAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Instance Encryption Protector Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_TRANSPARENTDATAENCRYPTIONAZUREASYNCOPERATION,
      label: 'Sql Locations Transparent Data Encryption Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_TRANSPARENTDATAENCRYPTIONOPERATIONRESULTS,
      label: 'Sql Locations Transparent Data Encryption Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDTRANSPARENTDATAENCRYPTIONAZUREASYNCOPERATION,
      label:
        'Sql Locations Managedtransparent Data Encryption Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDTRANSPARENTDATAENCRYPTIONOPERATIONRESULTS,
      label:
        'Sql Locations Managedtransparent Data Encryption Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_TDECERTIFICATES,
      label: 'Sql Servers Tde Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_TDECERTAZUREASYNCOPERATION,
      label: 'Sql Locations Tde Cert Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_TDECERTOPERATIONRESULTS,
      label: 'Sql Locations Tde Cert Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERAZUREASYNCOPERATION,
      label: 'Sql Locations Server Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVEROPERATIONRESULTS,
      label: 'Sql Locations Server Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_USAGES,
      label: 'Sql Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_CHECKNAMEAVAILABILITY,
      label: 'Sql Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS,
      label: 'Sql Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      label: 'Sql Servers Databases',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_SERVICEOBJECTIVES,
      label: 'Sql Servers Service Objectives',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_COMMUNICATIONLINKS,
      label: 'Sql Servers Communication Links',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ADMINISTRATORS,
      label: 'Sql Servers Administrators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ADMINISTRATOROPERATIONRESULTS,
      label: 'Sql Servers Administrator Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERADMINISTRATORAZUREASYNCOPERATION,
      label: 'Sql Locations Server Administrator Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERADMINISTRATOROPERATIONRESULTS,
      label: 'Sql Locations Server Administrator Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_RESTORABLEDROPPEDDATABASES,
      label: 'Sql Servers Restorable Dropped Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_RECOVERABLEDATABASES,
      label: 'Sql Servers Recoverable Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_GEOBACKUPPOLICIES,
      label: 'Sql Servers Databases Geo Backup Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_IMPORT,
      label: 'Sql Servers Import',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_IMPORTEXPORTOPERATIONRESULTS,
      label: 'Sql Servers Import Export Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_OPERATIONRESULTS,
      label: 'Sql Servers Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_BACKUPLONGTERMRETENTIONPOLICIES,
      label: 'Sql Servers Databases Backup Long Term Retention Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_BACKUPSHORTTERMRETENTIONPOLICIES,
      label: 'Sql Servers Databases Backup Short Term Retention Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASESECURITYPOLICIES,
      label: 'Sql Servers Database Security Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_AUTOMATICTUNING,
      label: 'Sql Servers Automatic Tuning',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_AUTOMATICTUNING,
      label: 'Sql Servers Databases Automatic Tuning',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_TRANSPARENTDATAENCRYPTION,
      label: 'Sql Servers Databases Transparent Data Encryption',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_LEDGERDIGESTUPLOADS,
      label: 'Sql Servers Databases Ledger Digest Uploads',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LEDGERDIGESTUPLOADSAZUREASYNCOPERATION,
      label: 'Sql Locations Ledger Digest Uploads Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LEDGERDIGESTUPLOADSOPERATIONRESULTS,
      label: 'Sql Locations Ledger Digest Uploads Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_RECOMMENDEDELASTICPOOLS,
      label: 'Sql Servers Recommended Elastic Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_DATAMASKINGPOLICIES,
      label: 'Sql Servers Databases Data Masking Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_DATAMASKINGPOLICIES_RULES,
      label: 'Sql Servers Databases Data Masking Policies Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_SECURITYALERTPOLICIES,
      label: 'Sql Servers Databases Security Alert Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_SECURITYALERTPOLICIES,
      label: 'Sql Servers Security Alert Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_ADVANCEDTHREATPROTECTIONSETTINGS,
      label: 'Sql Servers Databases Advanced Threat Protection Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ADVANCEDTHREATPROTECTIONSETTINGS,
      label: 'Sql Servers Advanced Threat Protection Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_DATABASES_ADVANCEDTHREATPROTECTIONSETTINGS,
      label:
        'Sql Managed Instances Databases Advanced Threat Protection Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_ADVANCEDTHREATPROTECTIONSETTINGS,
      label: 'Sql Managed Instances Advanced Threat Protection Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_AUDITINGSETTINGS,
      label: 'Sql Servers Databases Auditing Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_AUDITINGSETTINGS,
      label: 'Sql Servers Auditing Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_EXTENDEDAUDITINGSETTINGS,
      label: 'Sql Servers Extended Auditing Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DEVOPSAUDITINGSETTINGS,
      label: 'Sql Servers Dev Ops Auditing Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_AUDITINGSETTINGSAZUREASYNCOPERATION,
      label: 'Sql Locations Auditing Settings Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_AUDITINGSETTINGSOPERATIONRESULTS,
      label: 'Sql Locations Auditing Settings Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_EXTENDEDAUDITINGSETTINGSAZUREASYNCOPERATION,
      label: 'Sql Locations Extended Auditing Settings Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_EXTENDEDAUDITINGSETTINGSOPERATIONRESULTS,
      label: 'Sql Locations Extended Auditing Settings Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DEVOPSAUDITINGSETTINGSOPERATIONRESULTS,
      label: 'Sql Locations Dev Ops Auditing Settings Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DEVOPSAUDITINGSETTINGSAZUREASYNCOPERATION,
      label: 'Sql Locations Dev Ops Auditing Settings Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ELASTICPOOLAZUREASYNCOPERATION,
      label: 'Sql Locations Elastic Pool Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ELASTICPOOLOPERATIONRESULTS,
      label: 'Sql Locations Elastic Pool Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ELASTICPOOLS,
      label: 'Sql Servers Elasticpools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_JOBACCOUNTS,
      label: 'Sql Servers Job Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_JOBAGENTS,
      label: 'Sql Servers Job Agents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_JOBAGENTOPERATIONRESULTS,
      label: 'Sql Locations Job Agent Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_JOBAGENTAZUREASYNCOPERATION,
      label: 'Sql Locations Job Agent Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_JOBAGENTS_PRIVATEENDPOINTS,
      label: 'Sql Servers Job Agents Private Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_JOBAGENTPRIVATEENDPOINTOPERATIONRESULTS,
      label: 'Sql Locations Job Agent Private Endpoint Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_JOBAGENTPRIVATEENDPOINTAZUREASYNCOPERATION,
      label: 'Sql Locations Job Agent Private Endpoint Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_JOBAGENTS_JOBS,
      label: 'Sql Servers Job Agents Jobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_JOBAGENTS_JOBS_STEPS,
      label: 'Sql Servers Job Agents Jobs Steps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_JOBAGENTS_JOBS_EXECUTIONS,
      label: 'Sql Servers Job Agents Jobs Executions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DISASTERRECOVERYCONFIGURATION,
      label: 'Sql Servers Disaster Recovery Configuration',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DNSALIASES,
      label: 'Sql Servers Dns Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DNSALIASASYNCOPERATION,
      label: 'Sql Locations Dns Alias Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DNSALIASOPERATIONRESULTS,
      label: 'Sql Locations Dns Alias Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_FAILOVERGROUPS,
      label: 'Sql Servers Failover Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_FAILOVERGROUPAZUREASYNCOPERATION,
      label: 'Sql Locations Failover Group Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_FAILOVERGROUPOPERATIONRESULTS,
      label: 'Sql Locations Failover Group Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_FIREWALLRULESOPERATIONRESULTS,
      label: 'Sql Locations Firewall Rules Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_FIREWALLRULESAZUREASYNCOPERATION,
      label: 'Sql Locations Firewall Rules Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_IPV6FIREWALLRULESOPERATIONRESULTS,
      label: 'Sql Locations Ipv6 Firewall Rules Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_IPV6FIREWALLRULESAZUREASYNCOPERATION,
      label: 'Sql Locations Ipv6 Firewall Rules Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'Sql Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_VIRTUALNETWORKRULES,
      label: 'Sql Servers Virtual Network Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_VIRTUALNETWORKRULESOPERATIONRESULTS,
      label: 'Sql Locations Virtual Network Rules Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_VIRTUALNETWORKRULESAZUREASYNCOPERATION,
      label: 'Sql Locations Virtual Network Rules Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETSOPERATIONRESULTS,
      label:
        'Sql Locations Delete Virtual Network Or Subnets Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETSAZUREASYNCOPERATION,
      label:
        'Sql Locations Delete Virtual Network Or Subnets Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DATABASERESTOREAZUREASYNCOPERATION,
      label: 'Sql Locations Database Restore Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_USAGES,
      label: 'Sql Servers Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_METRICDEFINITIONS,
      label: 'Sql Servers Databases Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_METRICS,
      label: 'Sql Servers Databases Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_AGGREGATEDDATABASEMETRICS,
      label: 'Sql Servers Aggregated Database Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ELASTICPOOLS_METRICS,
      label: 'Sql Servers Elasticpools Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ELASTICPOOLS_METRICDEFINITIONS,
      label: 'Sql Servers Elasticpools Metricdefinitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_TOPQUERIES,
      label: 'Sql Servers Databases Top Queries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_TOPQUERIES_QUERYTEXT,
      label: 'Sql Servers Databases Top Queries Query Text',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ADVISORS,
      label: 'Sql Servers Advisors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ELASTICPOOLS_ADVISORS,
      label: 'Sql Servers Elastic Pools Advisors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_ADVISORS,
      label: 'Sql Servers Databases Advisors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_EXTENSIONS,
      label: 'Sql Servers Databases Extensions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_ELASTICPOOLESTIMATES,
      label: 'Sql Servers Elastic Pool Estimates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_AUDITRECORDS,
      label: 'Sql Servers Databases Audit Records',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_VULNERABILITYASSESSMENTSCANS,
      label: 'Sql Servers Databases  Vulnerability Assessment Scans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_WORKLOADGROUPS,
      label: 'Sql Servers Databases Workload Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_VULNERABILITYASSESSMENTS,
      label: 'Sql Servers Databases Vulnerability Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_VULNERABILITYASSESSMENTS,
      label: 'Sql Servers Vulnerability Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_DATABASES_VULNERABILITYASSESSMENTS,
      label: 'Sql Managed Instances Databases Vulnerability Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_VULNERABILITYASSESSMENTS,
      label: 'Sql Managed Instances Vulnerability Assessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_VULNERABILITYASSESSMENTSETTINGS,
      label: 'Sql Servers Databases  Vulnerability Assessment Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_VULNERABILITYASSESSMENT,
      label: 'Sql Servers Databases  Vulnerability Assessment',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_VULNERABILITYASSESSMENTSCANAZUREASYNCOPERATION,
      label:
        'Sql Locations Vulnerability Assessment Scan Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_VULNERABILITYASSESSMENTSCANOPERATIONRESULTS,
      label: 'Sql Locations Vulnerability Assessment Scan Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_SQLVULNERABILITYASSESSMENTS,
      label: 'Sql Servers Databases Sqlvulnerabilityassessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_SQLVULNERABILITYASSESSMENTS,
      label: 'Sql Servers Sqlvulnerabilityassessments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SQLVULNERABILITYASSESSMENTAZUREASYNCOPERATION,
      label: 'Sql Locations Sql Vulnerability Assessment Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SQLVULNERABILITYASSESSMENTOPERATIONRESULTS,
      label: 'Sql Locations Sql Vulnerability Assessment Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_RECOMMENDEDSENSITIVITYLABELS,
      label: 'Sql Servers Databases Recommended Sensitivity Labels',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_SYNCGROUPS,
      label: 'Sql Servers Databases Sync Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES_SYNCGROUPS_SYNCMEMBERS,
      label: 'Sql Servers Databases Sync Groups Sync Members',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_SYNCAGENTS,
      label: 'Sql Servers Sync Agents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_INSTANCEPOOLS,
      label: 'Sql Instance Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_IMPORTEXPORTOPERATIONRESULTS,
      label: 'Sql Locations Import Export Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_IMPORTEXPORTAZUREASYNCOPERATION,
      label: 'Sql Locations Import Export Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_INSTANCEPOOLOPERATIONRESULTS,
      label: 'Sql Locations Instance Pool Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_INSTANCEPOOLAZUREASYNCOPERATION,
      label: 'Sql Locations Instance Pool Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES,
      label: 'Sql Managed Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_ADMINISTRATORS,
      label: 'Sql Managed Instances Administrators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_DATABASES,
      label: 'Sql Managed Instances Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_RECOVERABLEDATABASES,
      label: 'Sql Managed Instances Recoverable Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_METRICS,
      label: 'Sql Managed Instances Metrics',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_METRICDEFINITIONS,
      label: 'Sql Managed Instances Metric Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_DATABASES_BACKUPLONGTERMRETENTIONPOLICIES,
      label:
        'Sql Managed Instances Databases Backup Long Term Retention Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_SQLAGENT,
      label: 'Sql Managed Instances Sql Agent',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_STARTSTOPSCHEDULES,
      label: 'Sql Managed Instances Start Stop Schedules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEPRIVATEENDPOINTCONNECTIONPROXYOPERATIONRESULTS,
      label:
        'Sql Locations Managed Instance Private Endpoint Connection Proxy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEPRIVATEENDPOINTCONNECTIONPROXYAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Instance Private Endpoint Connection Proxy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEPRIVATEENDPOINTCONNECTIONOPERATIONRESULTS,
      label:
        'Sql Locations Managed Instance Private Endpoint Connection Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEPRIVATEENDPOINTCONNECTIONAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Instance Private Endpoint Connection Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONMANAGEDINSTANCES,
      label: 'Sql Locations Long Term Retention Managed Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONMANAGEDINSTANCEBACKUPS,
      label: 'Sql Locations Long Term Retention Managed Instance Backups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCELONGTERMRETENTIONPOLICYOPERATIONRESULTS,
      label:
        'Sql Locations Managed Instance Long Term Retention Policy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCELONGTERMRETENTIONPOLICYAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Instance Long Term Retention Policy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONMANAGEDINSTANCEBACKUPOPERATIONRESULTS,
      label:
        'Sql Locations Long Term Retention Managed Instance Backup Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONMANAGEDINSTANCEBACKUPAZUREASYNCOPERATION,
      label:
        'Sql Locations Long Term Retention Managed Instance Backup Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASEAZUREASYNCOPERATION,
      label: 'Sql Locations Managed Database Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASEOPERATIONRESULTS,
      label: 'Sql Locations Managed Database Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASERESTOREAZUREASYNCOPERATION,
      label: 'Sql Locations Managed Database Restore Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASERESTOREOPERATIONRESULTS,
      label: 'Sql Locations Managed Database Restore Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASECOMPLETERESTOREAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Database Complete Restore Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASECOMPLETERESTOREOPERATIONRESULTS,
      label:
        'Sql Locations Managed Database Complete Restore Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDSERVERSECURITYALERTPOLICIESAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Server Security Alert Policies Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_STOPMANAGEDINSTANCEAZUREASYNCOPERATION,
      label: 'Sql Locations Stop Managed Instance Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_STOPMANAGEDINSTANCEOPERATIONRESULTS,
      label: 'Sql Locations Stop Managed Instance Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_STARTMANAGEDINSTANCEAZUREASYNCOPERATION,
      label: 'Sql Locations Start Managed Instance Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_STARTMANAGEDINSTANCEOPERATIONRESULTS,
      label: 'Sql Locations Start Managed Instance Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_TDECERTIFICATES,
      label: 'Sql Managed Instances Tde Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCETDECERTAZUREASYNCOPERATION,
      label: 'Sql Locations Managed Instance Tde Cert Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCETDECERTOPERATIONRESULTS,
      label: 'Sql Locations Managed Instance Tde Cert Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDSERVERSECURITYALERTPOLICIESOPERATIONRESULTS,
      label:
        'Sql Locations Managed Server Security Alert Policies Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SECURITYALERTPOLICIESAZUREASYNCOPERATION,
      label: 'Sql Locations Security Alert Policies Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SECURITYALERTPOLICIESOPERATIONRESULTS,
      label: 'Sql Locations Security Alert Policies Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ADVANCEDTHREATPROTECTIONAZUREASYNCOPERATION,
      label: 'Sql Locations Advanced Threat Protection Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ADVANCEDTHREATPROTECTIONOPERATIONRESULTS,
      label: 'Sql Locations Advanced Threat Protection Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEADVANCEDTHREATPROTECTIONAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Instance Advanced Threat Protection Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEADVANCEDTHREATPROTECTIONOPERATIONRESULTS,
      label:
        'Sql Locations Managed Instance Advanced Threat Protection Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_DNSALIASES,
      label: 'Sql Managed Instances Dns Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDNSALIASASYNCOPERATION,
      label: 'Sql Locations Managed Dns Alias Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDNSALIASOPERATIONRESULTS,
      label: 'Sql Locations Managed Dns Alias Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_VIRTUALCLUSTERS,
      label: 'Sql Virtual Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_VIRTUALCLUSTERAZUREASYNCOPERATION,
      label: 'Sql Locations Virtual Cluster Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_VIRTUALCLUSTEROPERATIONRESULTS,
      label: 'Sql Locations Virtual Cluster Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_UPDATEMANAGEDINSTANCEDNSSERVERSAZUREASYNCOPERATION,
      label:
        'Sql Locations Update Managed Instance Dns Servers Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_UPDATEMANAGEDINSTANCEDNSSERVERSOPERATIONRESULTS,
      label:
        'Sql Locations Update Managed Instance Dns Servers Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEAZUREASYNCOPERATION,
      label: 'Sql Locations Managed Instance Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEOPERATIONRESULTS,
      label: 'Sql Locations Managed Instance Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DISTRIBUTEDAVAILABILITYGROUPSOPERATIONRESULTS,
      label: 'Sql Locations Distributed Availability Groups Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_DISTRIBUTEDAVAILABILITYGROUPSAZUREASYNCOPERATION,
      label:
        'Sql Locations Distributed Availability Groups Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERTRUSTCERTIFICATESOPERATIONRESULTS,
      label: 'Sql Locations Server Trust Certificates Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERTRUSTCERTIFICATESAZUREASYNCOPERATION,
      label: 'Sql Locations Server Trust Certificates Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ADMINISTRATORAZUREASYNCOPERATION,
      label: 'Sql Locations Administrator Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_ADMINISTRATOROPERATIONRESULTS,
      label: 'Sql Locations Administrator Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SYNCGROUPOPERATIONRESULTS,
      label: 'Sql Locations Sync Group Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SYNCGROUPAZUREASYNCOPERATION,
      label: 'Sql Locations Sync Group Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SYNCMEMBEROPERATIONRESULTS,
      label: 'Sql Locations Sync Member Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SYNCAGENTOPERATIONRESULTS,
      label: 'Sql Locations Sync Agent Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SYNCDATABASEIDS,
      label: 'Sql Locations Sync Database Ids',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONSERVERS,
      label: 'Sql Locations Long Term Retention Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONBACKUPS,
      label: 'Sql Locations Long Term Retention Backups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONPOLICYOPERATIONRESULTS,
      label: 'Sql Locations Long Term Retention Policy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONPOLICYAZUREASYNCOPERATION,
      label: 'Sql Locations Long Term Retention Policy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONBACKUPOPERATIONRESULTS,
      label: 'Sql Locations Long Term Retention Backup Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_LONGTERMRETENTIONBACKUPAZUREASYNCOPERATION,
      label: 'Sql Locations Long Term Retention Backup Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_CHANGELONGTERMRETENTIONBACKUPACCESSTIEROPERATIONRESULTS,
      label:
        'Sql Locations Change Long Term Retention Backup Access Tier Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_CHANGELONGTERMRETENTIONBACKUPACCESSTIERAZUREASYNCOPERATION,
      label:
        'Sql Locations Change Long Term Retention Backup Access Tier Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SHORTTERMRETENTIONPOLICYOPERATIONRESULTS,
      label: 'Sql Locations Short Term Retention Policy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SHORTTERMRETENTIONPOLICYAZUREASYNCOPERATION,
      label: 'Sql Locations Short Term Retention Policy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDSHORTTERMRETENTIONPOLICYOPERATIONRESULTS,
      label:
        'Sql Locations Managed Short Term Retention Policy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDSHORTTERMRETENTIONPOLICYAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Short Term Retention Policy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_INSTANCEFAILOVERGROUPS,
      label: 'Sql Locations Instance Failover Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_INSTANCEFAILOVERGROUPAZUREASYNCOPERATION,
      label: 'Sql Locations Instance Failover Group Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_INSTANCEFAILOVERGROUPOPERATIONRESULTS,
      label: 'Sql Locations Instance Failover Group Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYOPERATIONRESULTS,
      label:
        'Sql Locations Private Endpoint Connection Proxy Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONPROXYAZUREASYNCOPERATION,
      label:
        'Sql Locations Private Endpoint Connection Proxy Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONOPERATIONRESULTS,
      label: 'Sql Locations Private Endpoint Connection Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_OUTBOUNDFIREWALLRULESAZUREASYNCOPERATION,
      label: 'Sql Locations Outbound Firewall Rules Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_OUTBOUNDFIREWALLRULESOPERATIONRESULTS,
      label: 'Sql Locations Outbound Firewall Rules Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_PRIVATEENDPOINTCONNECTIONAZUREASYNCOPERATION,
      label: 'Sql Locations Private Endpoint Connection Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_NOTIFYAZUREASYNCOPERATION,
      label: 'Sql Locations Notify Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERTRUSTGROUPS,
      label: 'Sql Locations Server Trust Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERTRUSTGROUPOPERATIONRESULTS,
      label: 'Sql Locations Server Trust Group Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERTRUSTGROUPAZUREASYNCOPERATION,
      label: 'Sql Locations Server Trust Group Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASEMOVEOPERATIONRESULTS,
      label: 'Sql Locations Managed Database Move Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDDATABASEMOVEAZUREASYNCOPERATION,
      label: 'Sql Locations Managed Database Move Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_CONNECTIONPOLICIES,
      label: 'Sql Servers Connection Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_CONNECTIONPOLICIESAZUREASYNCOPERATION,
      label: 'Sql Locations Connection Policies Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_CONNECTIONPOLICIESOPERATIONRESULTS,
      label: 'Sql Locations Connection Policies Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_NOTIFYNETWORKSECURITYPERIMETERUPDATESAVAILABLE,
      label:
        'Sql Locations Notify Network Security Perimeter Updates Available',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_REPLICATIONLINKSAZUREASYNCOPERATION,
      label: 'Sql Locations Replication Links Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_REPLICATIONLINKSOPERATIONRESULTS,
      label: 'Sql Locations Replication Links Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDINSTANCEDTCAZUREASYNCOPERATION,
      label: 'Sql Locations Managed Instance Dtc Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_MANAGEDINSTANCES_DATABASES_LEDGERDIGESTUPLOADS,
      label: 'Sql Managed Instances Databases Ledger Digest Uploads',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDLEDGERDIGESTUPLOADSOPERATIONRESULTS,
      label: 'Sql Locations Managed Ledger Digest Uploads Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_MANAGEDLEDGERDIGESTUPLOADSAZUREASYNCOPERATION,
      label:
        'Sql Locations Managed Ledger Digest Uploads Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_LOCATIONS_SERVERCONFIGURATIONOPTIONAZUREASYNCOPERATION,
      label: 'Sql Locations Server Configuration Option Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_FAILOVERGROUPS_TRYPLANNEDBEFOREFORCEDFAILOVER,
      label: 'Sql Servers Failover Groups Try Planned Before Forced Failover',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_SQLVIRTUALMACHINEGROUPS,
      label: 'SqlVirtualMachine  Sql Virtual Machine Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_SQLVIRTUALMACHINES,
      label: 'SqlVirtualMachine  Sql Virtual Machines',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_SQLVIRTUALMACHINEGROUPS_AVAILABILITYGROUPLISTENERS,
      label:
        'SqlVirtualMachine  Sql Virtual Machine Groups  Availability Group Listeners',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_OPERATIONS,
      label: 'SqlVirtualMachine Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_LOCATIONS,
      label: 'SqlVirtualMachine  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_LOCATIONS_OPERATIONTYPES,
      label: 'SqlVirtualMachine  Locations  Operation Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_LOCATIONS_SQLVIRTUALMACHINEOPERATIONRESULTS,
      label:
        'SqlVirtualMachine  Locations Sql Virtual Machine Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_LOCATIONS_SQLVIRTUALMACHINEGROUPOPERATIONRESULTS,
      label:
        'SqlVirtualMachine  Locations Sql Virtual Machine Group Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_LOCATIONS_AVAILABILITYGROUPLISTENEROPERATIONRESULTS,
      label:
        'SqlVirtualMachine  Locations Availability Group Listener Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SQLVIRTUALMACHINE_LOCATIONS_REGISTERSQLVMCANDIDATE,
      label: 'SqlVirtualMachine  Locations Register Sql Vm Candidate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STANDBYPOOL_LOCATIONS,
      label: 'StandbyPool  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STANDBYPOOL_LOCATIONS_OPERATIONSTATUSES,
      label: 'StandbyPool  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEACTIONS_LOCATIONS,
      label: 'StorageActions Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_CACHES,
      label: 'StorageCache Caches',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_CACHES_STORAGETARGETS,
      label: 'StorageCache Caches Storage Targets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_AMLFILESYSTEMS,
      label: 'StorageCache Aml Filesystems',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_OPERATIONS,
      label: 'StorageCache Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_USAGEMODELS,
      label: 'StorageCache Usage Models',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_CHECKAMLFSSUBNETS,
      label: 'StorageCache Check Aml F S Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_GETREQUIREDAMLFSSUBNETSSIZE,
      label: 'StorageCache Get Required Aml F S Subnets Size',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_LOCATIONS,
      label: 'StorageCache Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_LOCATIONS_ASCOPERATIONS,
      label: 'StorageCache Locations Ascoperations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGECACHE_LOCATIONS_USAGES,
      label: 'StorageCache Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_STORAGEMOVERS,
      label: 'StorageMover Storage Movers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_STORAGEMOVERS_PROJECTS,
      label: 'StorageMover Storage Movers Projects',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_STORAGEMOVERS_AGENTS,
      label: 'StorageMover Storage Movers Agents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_STORAGEMOVERS_ENDPOINTS,
      label: 'StorageMover Storage Movers Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_STORAGEMOVERS_PROJECTS_JOBDEFINITIONS,
      label: 'StorageMover Storage Movers Projects Job Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_OPERATIONS,
      label: 'StorageMover Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_STORAGEMOVERS_PROJECTS_JOBDEFINITIONS_JOBRUNS,
      label: 'StorageMover Storage Movers Projects Job Definitions Job Runs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_LOCATIONS,
      label: 'StorageMover Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGEMOVER_LOCATIONS_OPERATIONSTATUSES,
      label: 'StorageMover Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_STORAGESYNCSERVICES,
      label: 'StorageSync Storage Sync Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_STORAGESYNCSERVICES_SYNCGROUPS,
      label: 'StorageSync Storage Sync Services Sync Groups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_STORAGESYNCSERVICES_SYNCGROUPS_CLOUDENDPOINTS,
      label: 'StorageSync Storage Sync Services Sync Groups Cloud Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_STORAGESYNCSERVICES_SYNCGROUPS_SERVERENDPOINTS,
      label: 'StorageSync Storage Sync Services Sync Groups Server Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_STORAGESYNCSERVICES_REGISTEREDSERVERS,
      label: 'StorageSync Storage Sync Services Registered Servers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_STORAGESYNCSERVICES_WORKFLOWS,
      label: 'StorageSync Storage Sync Services Workflows',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_OPERATIONS,
      label: 'StorageSync Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_LOCATIONS,
      label: 'StorageSync Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'StorageSync Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_LOCATIONS_WORKFLOWS,
      label: 'StorageSync Locations Workflows',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_LOCATIONS_OPERATIONS,
      label: 'StorageSync Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGESYNC_LOCATIONS_OPERATIONRESULTS,
      label: 'StorageSync Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STORAGETASKS_LOCATIONS,
      label: 'StorageTasks Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_STREAMINGJOBS,
      label: 'StreamAnalytics Streamingjobs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_CLUSTERS,
      label: 'StreamAnalytics Clusters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_CLUSTERS_PRIVATEENDPOINTS,
      label: 'StreamAnalytics Clusters Private Endpoints',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS,
      label: 'StreamAnalytics Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS_QUOTAS,
      label: 'StreamAnalytics Locations Quotas',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS_TESTQUERY,
      label: 'StreamAnalytics Locations Test Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS_COMPILEQUERY,
      label: 'StreamAnalytics Locations Compile Query',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS_SAMPLEINPUT,
      label: 'StreamAnalytics Locations Sample Input',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS_TESTINPUT,
      label: 'StreamAnalytics Locations Test Input',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS_TESTOUTPUT,
      label: 'StreamAnalytics Locations Test Output',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_LOCATIONS_OPERATIONRESULTS,
      label: 'StreamAnalytics Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_STREAMANALYTICS_OPERATIONS,
      label: 'StreamAnalytics Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_SUBSCRIPTIONDEFINITIONS,
      label: 'Subscription  Subscription Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_SUBSCRIPTIONOPERATIONS,
      label: 'Subscription  Subscription Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_CREATESUBSCRIPTION,
      label: 'Subscription  Create Subscription',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_OPERATIONS,
      label: 'Subscription Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_CANCEL,
      label: 'Subscription Cancel',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_VALIDATECANCEL,
      label: 'Subscription Validate Cancel',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_RENAME,
      label: 'Subscription Rename',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_ENABLE,
      label: 'Subscription Enable',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_SUBSCRIPTIONS,
      label: 'Subscription Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_ALIASES,
      label: 'Subscription Aliases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_OPERATIONRESULTS,
      label: 'Subscription Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_ACCEPTCHANGETENANT,
      label: 'Subscription Accept Change Tenant',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_CHANGETENANTSTATUS,
      label: 'Subscription Change Tenant Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_CHANGETENANTREQUEST,
      label: 'Subscription Change Tenant Request',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_POLICIES,
      label: 'Subscription Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_ACCEPTOWNERSHIP,
      label: 'Subscription Accept Ownership',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUBSCRIPTION_ACCEPTOWNERSHIPSTATUS,
      label: 'Subscription Accept Ownership Status',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_OPERATIONS,
      label: 'support Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_CHECKNAMEAVAILABILITY,
      label: 'support Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_SERVICES,
      label: 'support Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_SERVICES_PROBLEMCLASSIFICATIONS,
      label: 'support Services Problemclassifications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_SUPPORTTICKETS,
      label: 'support Supporttickets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_SUPPORTTICKETS_COMMUNICATIONS,
      label: 'support Supporttickets Communications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_OPERATIONRESULTS,
      label: 'support Operationresults',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_OPERATIONSSTATUS,
      label: 'support Operationsstatus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_LOOKUPRESOURCEID,
      label: 'support Look Up Resource Id',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_FILEWORKSPACES,
      label: 'support File Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SUPPORT_FILEWORKSPACES_FILES,
      label: 'support File Workspaces Files',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES,
      label: 'Synapse Workspaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_BIGDATAPOOLS,
      label: 'Synapse Workspaces Big Data Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_SQLPOOLS,
      label: 'Synapse Workspaces Sql Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_SQLDATABASES,
      label: 'Synapse Workspaces Sql Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_SQLDATABASEAZUREASYNCOPERATION,
      label: 'Synapse Locations Sql Database Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_SQLDATABASEOPERATIONRESULTS,
      label: 'Synapse Locations Sql Database Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_KUSTOPOOLS,
      label: 'Synapse Workspaces Kusto Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_KUSTOPOOLOPERATIONRESULTS,
      label: 'Synapse Locations Kusto Pool Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_KUSTOPOOLCHECKNAMEAVAILABILITY,
      label: 'Synapse Locations Kusto Pool Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_KUSTOPOOLS_DATABASES,
      label: 'Synapse Workspaces Kusto Pools Databases',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_KUSTOPOOLS_ATTACHEDDATABASECONFIGURATIONS,
      label: 'Synapse Workspaces Kusto Pools Attacheddatabaseconfigurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_KUSTOPOOLS_DATABASES_DATACONNECTIONS,
      label: 'Synapse Workspaces Kusto Pools Databases Dataconnections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_SQLPOOLAZUREASYNCOPERATION,
      label: 'Synapse Locations Sql Pool Azure Async Operation',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_SQLPOOLOPERATIONRESULTS,
      label: 'Synapse Locations Sql Pool Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_OPERATIONSTATUSES,
      label: 'Synapse Workspaces Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_OPERATIONRESULTS,
      label: 'Synapse Workspaces Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_CHECKNAMEAVAILABILITY,
      label: 'Synapse Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_OPERATIONS,
      label: 'Synapse Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_KUSTOOPERATIONS,
      label: 'Synapse Kusto Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_PRIVATELINKHUBS,
      label: 'Synapse Private Link Hubs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS,
      label: 'Synapse Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_OPERATIONRESULTS,
      label: 'Synapse Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_OPERATIONSTATUSES,
      label: 'Synapse Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_LOCATIONS_USAGES,
      label: 'Synapse Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNAPSE_WORKSPACES_USAGES,
      label: 'Synapse Workspaces Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNTEX_DOCUMENTPROCESSORS,
      label: 'Syntex Document Processors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNTEX_OPERATIONS,
      label: 'Syntex Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNTEX_ACCOUNTS,
      label: 'Syntex Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNTEX_LOCATIONS,
      label: 'Syntex  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_SYNTEX_LOCATIONS_OPERATIONSTATUSES,
      label: 'Syntex  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_LOCATIONS,
      label: 'TestBase Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_LOCATIONS_OPERATIONSTATUSES,
      label: 'TestBase Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_SKUS,
      label: 'TestBase Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_OPERATIONS,
      label: 'TestBase Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS,
      label: 'TestBase Test Base Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_USAGES,
      label: 'TestBase Test Base Accounts Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_AVAILABLEOSS,
      label: 'TestBase Test Base Accounts Available O Ss',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_TESTTYPES,
      label: 'TestBase Test Base Accounts Test Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_FLIGHTINGRINGS,
      label: 'TestBase Test Base Accounts Flighting Rings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_PACKAGES,
      label: 'TestBase Test Base Accounts Packages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_PACKAGES_OSUPDATES,
      label: 'TestBase Test Base Accounts Packages Os Updates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_TESTSUMMARIES,
      label: 'TestBase Test Base Accounts Test Summaries',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_PACKAGES_FAVORITEPROCESSES,
      label: 'TestBase Test Base Accounts Packages Favorite Processes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_PACKAGES_TESTRESULTS,
      label: 'TestBase Test Base Accounts Packages Test Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_PACKAGES_TESTRESULTS_ANALYSISRESULTS,
      label:
        'TestBase Test Base Accounts Packages Test Results Analysis Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_EMAILEVENTS,
      label: 'TestBase Test Base Accounts Email Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_CUSTOMEREVENTS,
      label: 'TestBase Test Base Accounts Customer Events',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_FEATUREUPDATESUPPORTEDOSES,
      label: 'TestBase Test Base Accounts Feature Update Supported Oses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_AVAILABLEINPLACEUPGRADEOSS,
      label: 'TestBase Test Base Accounts Available Inplace Upgrade O Ss',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_FIRSTPARTYAPPS,
      label: 'TestBase Test Base Accounts First Party Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_DRAFTPACKAGES,
      label: 'TestBase Test Base Accounts Draft Packages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_ACTIONREQUESTS,
      label: 'TestBase Test Base Accounts Action Requests',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_TESTCONFIGURATIONS,
      label: 'TestBase Test Base Accounts Test Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_AVAILABLEVMCONFIGURATIONTYPES,
      label: 'TestBase Test Base Accounts Available V M Configuration Types',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_CUSTOMIMAGES,
      label: 'TestBase Test Base Accounts Custom Images',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_VHDS,
      label: 'TestBase Test Base Accounts Vhds',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_IMAGEDEFINITIONS,
      label: 'TestBase Test Base Accounts Image Definitions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_GALLERYAPPS,
      label: 'TestBase Test Base Accounts Gallery Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_GALLERYAPPS_GALLERYAPPSKUS,
      label: 'TestBase Test Base Accounts Gallery Apps Gallery App Skus',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_CHATSESSIONS,
      label: 'TestBase Test Base Accounts Chat Sessions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_FREEHOURBALANCES,
      label: 'TestBase Test Base Accounts Free Hour Balances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_CREDENTIALS,
      label: 'TestBase Test Base Accounts Credentials',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TESTBASE_TESTBASEACCOUNTS_TESTCONFIGURATIONS_TESTRESULTS,
      label: 'TestBase Test Base Accounts Test Configurations Test Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_ENVIRONMENTS,
      label: 'TimeSeriesInsights Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_ENVIRONMENTS_EVENTSOURCES,
      label: 'TimeSeriesInsights Environments Eventsources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_ENVIRONMENTS_REFERENCEDATASETS,
      label: 'TimeSeriesInsights Environments Reference Data Sets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_ENVIRONMENTS_ACCESSPOLICIES,
      label: 'TimeSeriesInsights Environments Access Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_ENVIRONMENTS_PRIVATELINKRESOURCES,
      label: 'TimeSeriesInsights Environments Private Link Resources',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_ENVIRONMENTS_PRIVATEENDPOINTCONNECTIONPROXIES,
      label:
        'TimeSeriesInsights Environments Private Endpoint Connection Proxies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_ENVIRONMENTS_PRIVATEENDPOINTCONNECTIONS,
      label: 'TimeSeriesInsights Environments Private Endpoint Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_TIMESERIESINSIGHTS_OPERATIONS,
      label: 'TimeSeriesInsights Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_USAGEBILLING_OPERATIONS,
      label: 'UsageBilling Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIDEOINDEXER_OPERATIONS,
      label: 'VideoIndexer Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIDEOINDEXER_LOCATIONS,
      label: 'VideoIndexer Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIDEOINDEXER_LOCATIONS_OPERATIONSTATUSES,
      label: 'VideoIndexer Locations Operationstatuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIDEOINDEXER_ACCOUNTS,
      label: 'VideoIndexer Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIDEOINDEXER_CHECKNAMEAVAILABILITY,
      label: 'VideoIndexer Checknameavailability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIDEOINDEXER_LOCATIONS_USERCLASSICACCOUNTS,
      label: 'VideoIndexer Locations Userclassicaccounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIDEOINDEXER_LOCATIONS_CLASSICACCOUNTS,
      label: 'VideoIndexer Locations Classicaccounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIRTUALMACHINEIMAGES_IMAGETEMPLATES,
      label: 'VirtualMachineImages Image Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIRTUALMACHINEIMAGES_IMAGETEMPLATES_RUNOUTPUTS,
      label: 'VirtualMachineImages Image Templates Run Outputs',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIRTUALMACHINEIMAGES_IMAGETEMPLATES_TRIGGERS,
      label: 'VirtualMachineImages Image Templates Triggers',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIRTUALMACHINEIMAGES_LOCATIONS,
      label: 'VirtualMachineImages Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIRTUALMACHINEIMAGES_LOCATIONS_OPERATIONS,
      label: 'VirtualMachineImages Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VIRTUALMACHINEIMAGES_OPERATIONS,
      label: 'VirtualMachineImages Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VISUALSTUDIO_ACCOUNT,
      label: 'visualstudio Account',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VISUALSTUDIO_OPERATIONS,
      label: 'visualstudio Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VISUALSTUDIO_ACCOUNT_EXTENSION,
      label: 'visualstudio Account Extension',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VISUALSTUDIO_CHECKNAMEAVAILABILITY,
      label: 'visualstudio Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VMWARE_LOCATIONS,
      label: 'VMware  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VMWARE_LOCATIONS_OPERATIONSTATUSES,
      label: 'VMware  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VMWARE_OPERATIONS,
      label: 'VMware  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VMWARE_VCENTERS_INVENTORYITEMS,
      label: 'VMware  V Centers  Inventory Items',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VOICESERVICES_OPERATIONS,
      label: 'VoiceServices  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VOICESERVICES_LOCATIONS,
      label: 'VoiceServices Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VOICESERVICES_LOCATIONS_CHECKNAMEAVAILABILITY,
      label: 'VoiceServices Locations Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VOICESERVICES_REGISTEREDSUBSCRIPTIONS,
      label: 'VoiceServices Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VSONLINE_ACCOUNTS,
      label: 'VSOnline Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VSONLINE_PLANS,
      label: 'VSOnline Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VSONLINE_OPERATIONS,
      label: 'VSOnline Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_VSONLINE_REGISTEREDSUBSCRIPTIONS,
      label: 'VSOnline Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_PUBLISHINGUSERS,
      label: 'Web Publishing Users',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_ISHOSTNAMEAVAILABLE,
      label: 'Web Ishostnameavailable',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_VALIDATE,
      label: 'Web Validate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_ISUSERNAMEAVAILABLE,
      label: 'Web Isusernameavailable',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_GENERATEGITHUBACCESSTOKENFORAPPSERVICECLI,
      label: 'Web Generate Github Access Token For Appservice C L I',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SOURCECONTROLS,
      label: 'Web Source Controls',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_AVAILABLESTACKS,
      label: 'Web Available Stacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_WEBAPPSTACKS,
      label: 'Web Web App Stacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_WEBAPPSTACKS,
      label: 'Web Locations Web App Stacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_FUNCTIONAPPSTACKS,
      label: 'Web Function App Stacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_FUNCTIONAPPSTACKS,
      label: 'Web Locations Function App Stacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES,
      label: 'Web Static Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_PREVIEWSTATICSITEWORKFLOWFILE,
      label: 'Web Locations Preview Static Site Workflow File',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES_USERPROVIDEDFUNCTIONAPPS,
      label: 'Web Static Sites User Provided Function Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES_LINKEDBACKENDS,
      label: 'Web Static Sites Linked Backends',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES_BUILDS_LINKEDBACKENDS,
      label: 'Web Static Sites Builds Linked Backends',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES_DATABASECONNECTIONS,
      label: 'Web Static Sites Database Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES_BUILDS_DATABASECONNECTIONS,
      label: 'Web Static Sites Builds Database Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES_BUILDS,
      label: 'Web Static Sites Builds',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_STATICSITES_BUILDS_USERPROVIDEDFUNCTIONAPPS,
      label: 'Web Static Sites Builds User Provided Function Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LISTSITESASSIGNEDTOHOSTNAME,
      label: 'Web List Sites Assigned To Host Name',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_GETNETWORKPOLICIES,
      label: 'Web Locations Get Network Policies',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_OPERATIONS,
      label: 'Web Locations Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_OPERATIONRESULTS,
      label: 'Web Locations Operation Results',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_NETWORKCONFIG,
      label: 'Web Sites Network Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_SLOTS_NETWORKCONFIG,
      label: 'Web Sites Slots Network Config',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_HOSTNAMEBINDINGS,
      label: 'Web Sites Host Name Bindings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_SLOTS_HOSTNAMEBINDINGS,
      label: 'Web Sites Slots Host Name Bindings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_OPERATIONS,
      label: 'Web Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_CERTIFICATES,
      label: 'Web Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SERVERFARMS,
      label: 'Web Server Farms',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES,
      label: 'Web Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_SLOTS,
      label: 'Web Sites Slots',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_RUNTIMES,
      label: 'Web Runtimes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_RECOMMENDATIONS,
      label: 'Web Recommendations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_RESOURCEHEALTHMETADATA,
      label: 'Web Resource Health Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_ASEREGIONS,
      label: 'Web Aseregions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_GEOREGIONS,
      label: 'Web Georegions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_PREMIERADDONS,
      label: 'Web Sites Premieraddons',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_HOSTINGENVIRONMENTS,
      label: 'Web Hosting Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_HOSTINGENVIRONMENTS_MULTIROLEPOOLS,
      label: 'Web Hosting Environments Multi Role Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_HOSTINGENVIRONMENTS_WORKERPOOLS,
      label: 'Web Hosting Environments Worker Pools',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_KUBEENVIRONMENTS,
      label: 'Web Kube Environments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_DEPLOYMENTLOCATIONS,
      label: 'Web Deployment Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_DELETEDSITES,
      label: 'Web Deleted Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_DELETEDSITES,
      label: 'Web Locations Deleted Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_ISHOSTINGENVIRONMENTNAMEAVAILABLE,
      label: 'Web Ishostingenvironmentnameavailable',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_DELETEVIRTUALNETWORKORSUBNETS,
      label: 'Web Locations Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_VALIDATEDELETEVIRTUALNETWORKORSUBNETS,
      label: 'Web Locations Validate Delete Virtual Network Or Subnets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_CONNECTIONS,
      label: 'Web Connections',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_CUSTOMAPIS,
      label: 'Web Custom Apis',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS,
      label: 'Web Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_LISTWSDLINTERFACES,
      label: 'Web Locations List Wsdl Interfaces',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_EXTRACTAPIDEFINITIONFROMWSDL,
      label: 'Web Locations Extract Api Definition From Wsdl',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_MANAGEDAPIS,
      label: 'Web Locations Managed Apis',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_RUNTIMES,
      label: 'Web Locations Runtimes',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_APIOPERATIONS,
      label: 'Web Locations Api Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_CONNECTIONGATEWAYS,
      label: 'Web Connection Gateways',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_CONNECTIONGATEWAYINSTALLATIONS,
      label: 'Web Locations Connection Gateway Installations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_CHECKNAMEAVAILABILITY,
      label: 'Web Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_BILLINGMETERS,
      label: 'Web Billing Meters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_VERIFYHOSTINGENVIRONMENTVNET,
      label: 'Web Verify Hosting Environment Vnet',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SERVERFARMS_EVENTGRIDFILTERS,
      label: 'Web Server Farms Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_EVENTGRIDFILTERS,
      label: 'Web Sites Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SITES_SLOTS_EVENTGRIDFILTERS,
      label: 'Web Sites Slots Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_HOSTINGENVIRONMENTS_EVENTGRIDFILTERS,
      label: 'Web Hosting Environments Event Grid Filters',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SERVERFARMS_FIRSTPARTYAPPS,
      label: 'Web Server Farms First Party Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_SERVERFARMS_FIRSTPARTYAPPS_KEYVAULTSETTINGS,
      label: 'Web Server Farms First Party Apps Key Vault Settings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_CONTAINERAPPS,
      label: 'Web Container Apps',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_CUSTOMHOSTNAMESITES,
      label: 'Web Customhostname Sites',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WEB_LOCATIONS_USAGES,
      label: 'Web Locations Usages',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WINDOWSESU_OPERATIONS,
      label: 'WindowsESU  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WINDOWSESU_LOCATIONS,
      label: 'WindowsESU  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WINDOWSESU_LOCATIONS_OPERATIONSTATUSES,
      label: 'WindowsESU  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WINDOWSIOT_DEVICESERVICES,
      label: 'WindowsIoT  Device Services',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WINDOWSIOT_OPERATIONS,
      label: 'WindowsIoT Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WINDOWSPUSHNOTIFICATIONSERVICES_CHECKNAMEAVAILABILITY,
      label: 'WindowsPushNotificationServices Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADBUILDER_LOCATIONS,
      label: 'WorkloadBuilder  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADBUILDER_LOCATIONS_OPERATIONSTATUSES,
      label: 'WorkloadBuilder  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADBUILDER_OPERATIONS,
      label: 'WorkloadBuilder  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_LOCATIONS,
      label: 'Workloads  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_LOCATIONS_OPERATIONSTATUSES,
      label: 'Workloads  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_SAPVIRTUALINSTANCES,
      label: 'Workloads Sap Virtual Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_SAPVIRTUALINSTANCES_APPLICATIONINSTANCES,
      label: 'Workloads Sap Virtual Instances Application Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_SAPVIRTUALINSTANCES_CENTRALINSTANCES,
      label: 'Workloads Sap Virtual Instances Central Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_SAPVIRTUALINSTANCES_DATABASEINSTANCES,
      label: 'Workloads Sap Virtual Instances Database Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_OPERATIONS,
      label: 'Workloads  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_MONITORS,
      label: 'Workloads Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_MONITORS_PROVIDERINSTANCES,
      label: 'Workloads Monitors Provider Instances',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_LOCATIONS_SAPVIRTUALINSTANCEMETADATA,
      label: 'Workloads  Locations Sap Virtual Instance Metadata',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_CONNECTORS,
      label: 'Workloads Connectors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_CONNECTORS_ACSSBACKUPS,
      label: 'Workloads Connectors Acss Backups',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.MICROSOFT_WORKLOADS_MONITORS_SAPLANDSCAPEMONITOR,
      label: 'Workloads Monitors Sap Landscape Monitor',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_OPERATIONS,
      label: 'NewRelic Observability Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_REGISTEREDSUBSCRIPTIONS,
      label: 'NewRelic Observability Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_LOCATIONS,
      label: 'NewRelic Observability Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_LOCATIONS_OPERATIONSTATUSES,
      label: 'NewRelic Observability Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_MONITORS,
      label: 'NewRelic Observability Monitors',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_MONITORS_TAGRULES,
      label: 'NewRelic Observability Monitors Tag Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_CHECKNAMEAVAILABILITY,
      label: 'NewRelic Observability Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_ACCOUNTS,
      label: 'NewRelic Observability Accounts',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_PLANS,
      label: 'NewRelic Observability Plans',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_ORGANIZATIONS,
      label: 'NewRelic Observability Organizations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NEWRELIC_OBSERVABILITY_MONITORS_MONITOREDSUBSCRIPTIONS,
      label: 'NewRelic Observability Monitors Monitored Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NGINX_NGINXPLUS_OPERATIONS,
      label: 'NGINX NGINXPLUS Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NGINX_NGINXPLUS_LOCATIONS,
      label: 'NGINX NGINXPLUS Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NGINX_NGINXPLUS_LOCATIONS_OPERATIONSTATUSES,
      label: 'NGINX NGINXPLUS Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NGINX_NGINXPLUS_NGINXDEPLOYMENTS_CONFIGURATIONS,
      label: 'NGINX NGINXPLUS Nginx Deployments Configurations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NGINX_NGINXPLUS_NGINXDEPLOYMENTS,
      label: 'NGINX NGINXPLUS Nginx Deployments',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.NGINX_NGINXPLUS_NGINXDEPLOYMENTS_CERTIFICATES,
      label: 'NGINX NGINXPLUS Nginx Deployments Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ORACLE_DATABASE_LOCATIONS,
      label: 'Oracle Database  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ORACLE_DATABASE_LOCATIONS_OPERATIONSTATUSES,
      label: 'Oracle Database  Locations  Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.ORACLE_DATABASE_OPERATIONS,
      label: 'Oracle Database  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_OPERATIONS,
      label: 'PaloAltoNetworks Cloudngfw Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_LOCATIONS,
      label: 'PaloAltoNetworks Cloudngfw Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_REGISTEREDSUBSCRIPTIONS,
      label: 'PaloAltoNetworks Cloudngfw Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_CHECKNAMEAVAILABILITY,
      label: 'PaloAltoNetworks Cloudngfw Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_LOCATIONS_OPERATIONSTATUSES,
      label: 'PaloAltoNetworks Cloudngfw  Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_FIREWALLS,
      label: 'PaloAltoNetworks Cloudngfw Firewalls',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_LOCALRULESTACKS,
      label: 'PaloAltoNetworks Cloudngfw Local Rulestacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_GLOBALRULESTACKS,
      label: 'PaloAltoNetworks Cloudngfw Global Rulestacks',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_LOCALRULESTACKS_LOCALRULES,
      label: 'PaloAltoNetworks Cloudngfw Local Rulestacks Local Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_LOCALRULESTACKS_FQDNLISTS,
      label: 'PaloAltoNetworks Cloudngfw Local Rulestacks Fqdnlists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_GLOBALRULESTACKS_FQDNLISTS,
      label: 'PaloAltoNetworks Cloudngfw Global Rulestacks Fqdnlists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_GLOBALRULESTACKS_PRERULES,
      label: 'PaloAltoNetworks Cloudngfw Global Rulestacks Pre Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_GLOBALRULESTACKS_POSTRULES,
      label: 'PaloAltoNetworks Cloudngfw Global Rulestacks Post Rules',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_GLOBALRULESTACKS_PREFIXLISTS,
      label: 'PaloAltoNetworks Cloudngfw Global Rulestacks Prefixlists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_LOCALRULESTACKS_PREFIXLISTS,
      label: 'PaloAltoNetworks Cloudngfw Local Rulestacks Prefixlists',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_GLOBALRULESTACKS_CERTIFICATES,
      label: 'PaloAltoNetworks Cloudngfw Global Rulestacks Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_LOCALRULESTACKS_CERTIFICATES,
      label: 'PaloAltoNetworks Cloudngfw Local Rulestacks Certificates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.PALOALTONETWORKS_CLOUDNGFW_FIREWALLS_STATUSES,
      label: 'PaloAltoNetworks Cloudngfw Firewalls Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.QUMULO_STORAGE_REGISTEREDSUBSCRIPTIONS,
      label: 'Qumulo Storage Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.QUMULO_STORAGE_LOCATIONS,
      label: 'Qumulo Storage Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.QUMULO_STORAGE_LOCATIONS_OPERATIONSTATUSES,
      label: 'Qumulo Storage Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.QUMULO_STORAGE_CHECKNAMEAVAILABILITY,
      label: 'Qumulo Storage Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.QUMULO_STORAGE_OPERATIONS,
      label: 'Qumulo Storage Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.QUMULO_STORAGE_FILESYSTEMS,
      label: 'Qumulo Storage File Systems',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SOLARWINDS_OBSERVABILITY_OPERATIONS,
      label: 'SolarWinds Observability Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SOLARWINDS_OBSERVABILITY_REGISTEREDSUBSCRIPTIONS,
      label: 'SolarWinds Observability Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SOLARWINDS_OBSERVABILITY_LOCATIONS,
      label: 'SolarWinds Observability Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SOLARWINDS_OBSERVABILITY_LOCATIONS_OPERATIONSTATUSES,
      label: 'SolarWinds Observability Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.SOLARWINDS_OBSERVABILITY_CHECKNAMEAVAILABILITY,
      label: 'SolarWinds Observability Check Name Availability',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_LOCATIONS,
      label: 'Wandisco Fusion  Locations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_LOCATIONS_OPERATIONSTATUSES,
      label: 'Wandisco Fusion  Locations Operation Statuses',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_REGISTEREDSUBSCRIPTIONS,
      label: 'Wandisco Fusion Registered Subscriptions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_OPERATIONS,
      label: 'Wandisco Fusion  Operations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS,
      label: 'Wandisco Fusion Migrators',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_TARGETS,
      label: 'Wandisco Fusion Migrators Targets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_LIVEDATAMIGRATIONS,
      label: 'Wandisco Fusion Migrators Live Data Migrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_EXCLUSIONTEMPLATES,
      label: 'Wandisco Fusion Migrators Exclusion Templates',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_METADATAMIGRATIONS,
      label: 'Wandisco Fusion Migrators Metadata Migrations',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_METADATATARGETS,
      label: 'Wandisco Fusion Migrators Metadata Targets',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_PATHMAPPINGS,
      label: 'Wandisco Fusion Migrators Path Mappings',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_DATATRANSFERAGENTS,
      label: 'Wandisco Fusion Migrators Data Transfer Agents',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.WANDISCO_FUSION_MIGRATORS_VERIFICATIONS,
      label: 'Wandisco Fusion Migrators Verifications',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    // AWS EMR
    {
      name: ResourceTypeEnum.AWS_EMR,
      label: 'AWS Elastic Map Reduce',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    // AWS LIGHTSAIL
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_INSTANCES,
      label: 'AWS Lightsail Instances',
      categoryId: RESOURCE_CATEGORY_IDS.CLOUD_MONITOR,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_DATABASES,
      label: 'AWS Lightsail Databases',
      categoryId: RESOURCE_CATEGORY_IDS.DATABASE,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_DISKS,
      label: 'AWS Lightsail Disks',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_BUCKETS,
      label: 'AWS Lightsail Buckets',
      categoryId: RESOURCE_CATEGORY_IDS.STORAGE,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_CERTIFICATE,
      label: 'AWS Lightsail Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_ALARM,
      label: 'AWS Lightsail Alarm',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_DISTRIBUTIONS,
      label: 'AWS Lightsail Distributions',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_LIGHTSAIL_LOAD_BALANCER,
      label: 'AWS Lightsail Load Balancer',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    // AWS IAM
    {
      name: ResourceTypeEnum.AWS_IAM_ROLE,
      label: 'AWS IAM Role',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_IAM_POLICY,
      label: 'AWS IAM Policy',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_IAM_SAML_PROVIDER,
      label: 'AWS Iam SAML Provider',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_IAM_VIRTUAL_MFA_DEVICE,
      label: 'AWS IAM Virtual Device',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_IAM_OPEN_ID_CONNECT_PROVIDER,
      label: 'AWS IAM OpenId Connect Provider',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.AWS_IAM_SERVER_CERTIFICATE,
      label: 'AWS IAM Server Certificate',
      categoryId: RESOURCE_CATEGORY_IDS.OTHERS,
    },
    {
      name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_AWS_ELASTIC_BEANSTALK,
      label: 'AWS Elastic Beanstalk',
      categoryId: RESOURCE_CATEGORY_IDS.CUSTOM_RECOMMENDATION_GENERATION,
    }    
  ],
  utilizationCharts: [
    // Instance
    // AWS
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.MEMORY_USAGE,
      sort: 1,
      status: false,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_OPS,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_BYTES,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_IN,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_OUT,
      sort: 7,
      status: true,
    },
    // GCP
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.MEMORY_USAGE,
      sort: 1,
      status: false,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_OPS,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_BYTES,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_IN,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_OUT,
      sort: 7,
      status: true,
    },

    // AZURE
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.MEMORY_USAGE,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_OPS,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_BYTES,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_IN,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_OUT,
      sort: 7,
      status: true,
    },

    // ALC
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.MEMORY_USAGE,
      sort: 1,
      status: false,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_OPS,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_BYTES,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_IN,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_OUT,
      sort: 7,
      status: true,
    },

    // HUAWEI
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.MEMORY_USAGE,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_OPS,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_BYTES,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_IN,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_OUT,
      sort: 7,
      status: true,
    },

    // TCC
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.MEMORY_USAGE,
      sort: 1,
      status: false,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_OPS,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_BYTES,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_IN,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_OUT,
      sort: 7,
      status: true,
    },

    //================================================
    // Reversed Instance
    // ALC
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_RESERVED_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RI_UTILIZATION,
      sort: 0,
      status: true,
    },
    //================================================
    // Spot Instance
    // TCC
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.MEMORY_USAGE,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_OPS,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_WRITE_BYTES,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.DISK_READ_BYTES,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_IN,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_SPOT_INSTANCE,
      chart: PerformanceMetricsTypeEnum.NETWORK_OUT,
      sort: 7,
      status: true,
    },
    //================================================
    // Volume
    // AWS
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_READ_BYTES,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_WRITE_IOPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_READ_IOPS,
      sort: 3,
      status: true,
    },

    // AZURE
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_READ_BYTES,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_WRITE_IOPS,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_READ_IOPS,
      sort: 3,
      status: true,
    },

    // ALC
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_READ_BYTES,
      sort: 1,
      status: true,
    },

    // HUAWEI
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.HUAWEI,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_READ_BYTES,
      sort: 1,
      status: true,
    },

    // TCC
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_VOLUME,
      chart: PerformanceMetricsTypeEnum.VOLUME_READ_BYTES,
      sort: 1,
      status: true,
    },
    //================================================
    // Loadbalancer
    // ALC
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_LOAD_BALANCER,
      chart: PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.CE_LOAD_BALANCER,
      chart: PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT,
      sort: 1,
      status: true,
    },

    // TCC
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_LOAD_BALANCER,
      chart: PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.TCC,
      resourceType: ResourceTypeEnum.CE_LOAD_BALANCER,
      chart: PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT,
      sort: 1,
      status: true,
    },

    //================================================
    // OBJECT STORAGE
    // AWS
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.STORAGE_NUMBER_OF_OBJECT,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.STORAGE_S3_SIZE_BYTE,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.STORAGE_S3_GET_REQUEST,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.STORAGE_S3_PUT_REQUEST,
      sort: 2,
      status: true,
    },
    // ALC
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart:
        PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_STORAGE_UTILIZATION,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_TX,
      sort: 2,
      status: true,
    },
    // {
    //   provider: CloudProvider.ALC,
    //   resourceType: ResourceTypeEnum.STORAGE_OBJECT,
    //   chart: PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_OUTBOUND,
    //   sort: 3,
    //   status: true,
    // },
    // {
    //   provider: CloudProvider.ALC,
    //   resourceType: ResourceTypeEnum.STORAGE_OBJECT,
    //   chart: PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_USER_INTERNET_INBOUND,
    //   sort: 4,
    //   status: true,
    // },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart:
        PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_BUCKET_STORAGE_UTILIZATION,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.ALC,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart:
        PerformanceMetricsTypeEnum.STORAGE_ALC_OSS_BUCKET_INTERNET_OUTBOUND,
      sort: 6,
      status: true,
    },

    //================================================
    // -- DYNAMODB

    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_DYNAMODB_TABLE,
      chart: PerformanceMetricsTypeEnum.DYNAMO_DB_SUCCESSFULL_REQUEST_LATENCY,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_DYNAMODB_TABLE,
      chart: PerformanceMetricsTypeEnum.DYNAMO_DB_CONSUMED_READ_CAPACITY_UNITS,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_DYNAMODB_TABLE,
      chart: PerformanceMetricsTypeEnum.DYNAMO_DB_CONSUMED_WRITE_CAPACITY_UNITS,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_DYNAMODB_TABLE,
      chart: PerformanceMetricsTypeEnum.DYNAMO_DB_READ_THROTTLE_EVENTS,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_DYNAMODB_TABLE,
      chart: PerformanceMetricsTypeEnum.DYNAMO_DB_WRITE_THROTTLE_EVENTS,
      sort: 1,
      status: true,
    },
    // AWS - CloudFront Distribution Metrics / Utilization
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
      chart:
        PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_UPLOADED_METRIC,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
      chart:
        PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_BYTES_DOWNLOADED_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
      chart:
        PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_REQUEST_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
      chart:
        PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_TOTAL_ERROR_RATE_METRIC,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
      chart:
        PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_4XX_ERROR_RATE_METRIC,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
      chart:
        PerformanceMetricsTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION_5XX_ERROR_RATE_METRIC,
      sort: 5,
      status: true,
    },

    //================================================
    // AWS
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_DATABASE_CONNECTIONS_METRIC,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_MEMORY_UTILIZATION_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_FREEABLE_MEMORY_METRIC,
      sort: 3,
      status: false,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_RECEIVE_METRIC,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_NETWORK_TRANSMIT_METRIC,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_READ_IOPS_METRIC,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_RDS_INSTANCE,
      chart: PerformanceMetricsTypeEnum.RDS_AWS_WRITE_IOPS_METRIC,
      sort: 7,
      status: true,
    },
    //================================================
    // AWS
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_HOST,
      chart:
        PerformanceMetricsTypeEnum.AWS_DEDICATED_HOST_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },

    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.NETWORK_HEALTH_CHECK,
      chart: PerformanceMetricsTypeEnum.AWS_ROUTE_53_HEALTH_CHECK_METRIC,
      sort: 1,
      status: true,
    },

    // AZURE Account Storage
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_USED_CAPACITY_METRIC,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart:
        PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_TRANSACTIONS_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_INGRESS_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_EGRESS_METRIC,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart:
        PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_SERVER_LATENCY_METRIC,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart:
        PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_SUCCESS_E2E_LATENCY_METRIC,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart:
        PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_AVAILABILITY_METRIC,
      sort: 6,
      status: true,
    },

    // AZURE BLOB Storage
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_BLOB_CAPACITY_METRIC,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_BLOB_COUNT_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_CONTAINER_COUNT_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_INDEX_CAP_METRIC,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_TRANSACTIONS_METRIC,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_INGRESS_METRIC,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_EGRESS_METRIC,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.STORAGE_BLOB_SERVICE,
      chart: PerformanceMetricsTypeEnum.AZURE_STORAGE_AVAILABILITY_METRIC,
      sort: 7,
      status: true,
    },

    // GCP GCS
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.STORAGE_OBJECT,
      chart: PerformanceMetricsTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC,
      sort: 1,
      status: true,
    },

    // AWS ECS
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_ECS_SERVICE,
      chart: PerformanceMetricsTypeEnum.ECS_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_ECS_SERVICE,
      chart: PerformanceMetricsTypeEnum.ECS_MEMORY_UTILIZATION_METRIC,
      sort: 2,
      status: true,
    },
    // AWS NAT
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_NAT_GATEWAY,
      chart:
        PerformanceMetricsTypeEnum.NAT_GATEWAY_ACTIVE_CONNECTION_COUNT_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_NAT_GATEWAY,
      chart:
        PerformanceMetricsTypeEnum.NAT_GATEWAY_BYTES_IN_FROM_DESTINATION_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.CE_NAT_GATEWAY,
      chart:
        PerformanceMetricsTypeEnum.NAT_GATEWAY_BYTES_OUT_TO_DESTINATION_METRIC,
      sort: 3,
      status: true,
    },
    // AWS RedShift
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER,
      chart: PerformanceMetricsTypeEnum.REDSHIFT_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER,
      chart:
        PerformanceMetricsTypeEnum.REDSHIFT_PERCENTAGE_DISK_SPACE_USED_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER,
      chart: PerformanceMetricsTypeEnum.REDSHIFT_READ_THROUGHPUT_METRIC,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_REDSHIFT_CLUSTER,
      chart: PerformanceMetricsTypeEnum.REDSHIFT_WRITE_THROUGHPUT_METRIC,
      sort: 4,
      status: true,
    },

    // K8S NODE
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.K8S_NODE,
      chart: PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.K8S_NODE,
      chart: PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.K8S_NODE,
      chart: PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.GCP,
      resourceType: ResourceTypeEnum.K8S_NODE,
      chart: PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC,
      sort: 2,
      status: true,
    },

    // Azure SQL Database
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      chart: PerformanceMetricsTypeEnum.AZURE_SQL_CPU_UTILIZATION_METRIC,
      sort: 0,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      chart: PerformanceMetricsTypeEnum.AZURE_SQL_MEMORY_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      chart: PerformanceMetricsTypeEnum.AZURE_SQL_READ_IOPS_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      chart: PerformanceMetricsTypeEnum.AZURE_SQL_WRITE_IOPS_METRIC,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      chart: PerformanceMetricsTypeEnum.AZURE_SQL_NETWORK_RECEIVE_METRIC,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      chart: PerformanceMetricsTypeEnum.AZURE_SQL_NETWORK_TRANSMIT_METRIC,
      sort: 5,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.MICROSOFT_SQL_SERVERS_DATABASES,
      chart: PerformanceMetricsTypeEnum.AZURE_SQL_DATABASE_CONNECTIONS_METRIC,
      sort: 6,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.K8S_NODE,
      chart: PerformanceMetricsTypeEnum.K8S_NODE_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AZURE,
      resourceType: ResourceTypeEnum.K8S_NODE,
      chart: PerformanceMetricsTypeEnum.K8S_NODE_MEMORY_UTILIZATION_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_ELASTICACHE,
      chart: PerformanceMetricsTypeEnum.ELASTICACHE_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_ELASTICACHE,
      chart: PerformanceMetricsTypeEnum.ELASTICACHE_MEMORY_UTILIZATION_METRIC,
      sort: 2,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_ELASTICACHE,
      chart: PerformanceMetricsTypeEnum.ELASTICACHE_NETWORK_IN_METRIC,
      sort: 3,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.DB_ELASTICACHE,
      chart: PerformanceMetricsTypeEnum.ELASTICACHE_NETWORK_OUT_METRIC,
      sort: 4,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_OPENSEARCH_DOMAIN,
      chart: PerformanceMetricsTypeEnum.OPENSEARCH_CPU_UTILIZATION_METRIC,
      sort: 1,
      status: true,
    },
    {
      provider: CloudProvider.AWS,
      resourceType: ResourceTypeEnum.AWS_OPENSEARCH_DOMAIN,
      chart: PerformanceMetricsTypeEnum.OPENSEARCH_MEMORY_UTILIZATION_METRIC,
      sort: 2,
      status: true,
    },
  ],
}
