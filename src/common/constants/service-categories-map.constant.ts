/**
 * Service Group definitions for organizing services in UI
 */
export interface ServiceGroupDefinition {
  groupId: string
  groupName: string
  services: string[]
}

export const SERVICE_GROUPS: ServiceGroupDefinition[] = [
  {
    groupId: 'compute',
    groupName: 'Compute',
    services: [
      'AWS_ELASTIC_BEANSTALK',
      'AZ_APP_SERVICE',
      'VM',
      'K8S_NODE',
      'CLOUD_FUNCTION',
    ],
  },
  {
    groupId: 'storage',
    groupName: 'Storage',
    services: ['S3', 'SNAPSHOT', 'VOLUME','BLOB_STORAGE'],
  },
  {
    groupId: 'databases',
    groupName: 'Databases',
    services: [
      'RDS',
      'DYNAMO_DB',
      'REDSHIFT',
      'BIGQUERY',
      'OPENSEARCH',
      'SNOWFLAKE',
      'DATABRICKS_CLUSTER',
      'AZURE_MYSQL',
      'AZURE_SQL',
    ],
  },
  {
    groupId: 'caching',
    groupName: 'Caching Services',
    services: ['ELASTICACHE', 'AZURE_CACHE', 'MEMORYSTORE'],
  },
  {
    groupId: 'networking',
    groupName: 'Networking',
    services: ['LOAD_BALANCER', 'NAT_GATEWAY', 'ELASTIC_IP', 'NETWORK', 'DATA_TRANSFER'],
  },
  {
    groupId: 'analytics',
    groupName: 'Analytics & Big Data',
    services: [
      'SYNAPSE_ANALYTICS',
      'BIGQUERY',
      'AZURE_DATA_FACTORY',
      'AZURE_SYNAPSE',
      'AMAZON_CLOUDWATCH',
    ],
  },
  {
    groupId: 'containers',
    groupName: 'Containers',
    services: ['ECS', 'K8S_NODE'],
  },
  {
    groupId: 'special',
    groupName: 'Special Categories',
    services: ['CDN', 'AZURE_LOGIC_APPS'],
  },
  {
    groupId: 'sku-analysis',
    groupName: 'SKU Analysis',
    services: ['SKU_ANALYSIS'],
  },
]

/**
 * Maps service names to their threshold categories
 * Each service can have multiple categories (idle, underutilized, purchase planning, etc.)
 */
export const SERVICE_CATEGORIES_MAP: Record<string, string[]> = {
  // NAT Gateway
  NAT_GATEWAY: [
    'NAT_GATEWAY',
    'IDLE_NAT_GATEWAY',
    'UNDERUTILIZED_NAT_GATEWAY',
    'PURCHASE_PLANNING_NAT_GATEWAY',
  ],

  // RDS / Databases
  RDS: ['DATABASE','RDS', 'UNDERUTILIZED_RDS', 'PURCHASE_PLANNING_RDS', 'IDLE_RDS'],

  // Redshift
  REDSHIFT: ['IDLE_REDSHIFT', 'UNDERUTILIZED_REDSHIFT'],

  // VM / Compute
  VM: [
    'COMPUTE',
    'ANALYTICS',
    'UNDERUTILIZED_VM',
    'PURCHASE_PLANNING_RI',
    'SPOT_VM',
    'SPOT',
    'IDLE_VM',
    'AHB_RECOMMENDATION',
    'Microsoft.Compute',
    'MICROSOFT.COMPUTE',
    'microsoft.compute',
    'MONITORING',
  ],

  // Storage / Volume
  VOLUME: ['STORAGE', 'IDLE_VOLUME', 'UNDERUTILIZED_VOLUME'],

  // ElastiCache (AWS)
  ELASTICACHE: ['IDLE_ELASTICACHE', 'UNDERUTILIZED_ELASTICACHE','CACHE'],

  // Azure Cache (Azure)
  AZURE_CACHE: ['IDLE_AZURE_CACHE', 'UNDERUTILIZED_AZURE_CACHE'],

  // Memorystore (GCP)
  MEMORYSTORE: ['IDLE_MEMORYSTORE', 'UNDERUTILIZED_MEMORYSTORE'],

  // Synapse Analytics (Azure)
  SYNAPSE_ANALYTICS: [
    'IDLE_SYNAPSE_ANALYTICS',
    'UNDERUTILIZED_SYNAPSE_ANALYTICS',
  ],

  // DynamoDB
  DYNAMO_DB: ['DYNAMO_DB', 'IDLE_DYNAMO_DB', 'UNDERUTILIZED_DYNAMO_DB'],

  // S3
  S3: ['S3', 'IDLE_S3', 'UNDERUTILIZED_S3'],

  // ECS
  ECS: ['UNDERUTILIZED_ECS'],

  // K8S
  K8S_NODE: [
    'UNDERUTILIZED_K8S_NODE',
    'IDLE_K8S',
    'PURCHASE_PLANNING_K8S',
    'Microsoft.ContainerService',
  ],

  // OpenSearch
  OPENSEARCH: ['UNDERUTILIZED_OPENSEARCH'],

  // Azure App Service
  AZ_APP_SERVICE: [
    'AZ_APP_SERVICE',
    'IDLE_AZ_APP_SERVICE',
    'IDLE_APP_SERVICE', // Enum value used in recommendations
    'UNDERUTILIZED_AZ_APP_SERVICE',
    'UNDERUTILIZED_APP_SERVICE', // Enum value used in recommendations
    'PURCHASE_PLANNING_APP_SERVICE',
  ],

  // Load Balancer
  LOAD_BALANCER: [
    'LOAD_BALANCER',
    'IDLE_LOAD_BALANCER',
    'UNDERUTILIZED_LOAD_BALANCER',
    'PURCHASE_PLANNING_LOAD_BALANCER',
  ],

  // AWS Elastic Beanstalk
  AWS_ELASTIC_BEANSTALK: [
    'IDLE_AWS_ELASTIC_BEANSTALK',
  ],

  // BigQuery
  BIGQUERY: ['BIGQUERY_QUERY', 'BIGQUERY_STORAGE', 'BIGQUERY_OPTIMIZATION'],

  // CDN
  CDN: ['CDN', 'IDLE_CDN'],

  // Others
  ELASTIC_IP: ['ELASTIC_IP', 'IDLE_IP_ADDRESS'],
  SNAPSHOT: ['SNAPSHOT', 'IDLE_SNAPSHOT'],
  NETWORK: ['NETWORKING','NETWORK', 'Microsoft.Network', 'microsoft.network'],
  SKU_ANALYSIS: ['SKU_ANALYSIS'],
  CLOUD_FUNCTION: ['UNDERUTILIZED_CLOUD_FUNCTION'],

  // Blob Storage (Azure)
  BLOB_STORAGE: [
    'IDLE_BLOB_STORAGE',
    'UNDERUTILIZED_BLOB_STORAGE',
    'Microsoft.Storage',
  ],

  // GCS (Google Cloud Storage)
  GCS: ['IDLE_GCS', 'UNDERUTILIZED_GCS'],

  // Data Transfer
  DATA_TRANSFER: [
    'CROSS_REGION_OUTBOUND_DATA_TRANSFER',
    'INTERNET_EGRESS_DATA_TRANSFER',
    'CROSS_REGION_INBOUND_DATA_TRANSFER',
    'INTRA_REGION_DATA_TRANSFER',
  ],
  
  // Snowflake
  SNOWFLAKE: [
    'IDLE_SNOWFLAKE_WAREHOUSE',
    'UNDERUTILIZED_SNOWFLAKE_WAREHOUSE',
  ],
  
  // Databricks Cluster
  DATABRICKS_CLUSTER: [
    'IDLE_DATABRICKS_CLUSTER',
    'UNDERUTILIZED_DATABRICKS_CLUSTER',
  ],

  // Azure Data Factory
  AZURE_DATA_FACTORY: [
    'MICROSOFT.DATAFACTORY',
    'Microsoft.DataFactory',
  ],

  // Azure Database for MySQL
  AZURE_MYSQL: [
    'Microsoft.DBforMySQL',
    'Microsoft.DBForMySQL',
    'MICROSOFT.DBFORMYSQL',
  ],

  // Azure SQL
  AZURE_SQL: [
    'Microsoft.Sql',
    'MICROSOFT.SQL',
  ],

  // Azure Synapse (category string)
  AZURE_SYNAPSE: [
    'MICROSOFT.SYNAPSE',
    'Microsoft.Synapse',
  ],

  // Azure Logic Apps
  AZURE_LOGIC_APPS: [
    'MICROSOFT.LOGIC',
    'Microsoft.Logic',
  ],

  // Amazon CloudWatch
  AMAZON_CLOUDWATCH: [
    'AmazonCloudWatch',
    'AMAZONCLOUDWATCH',
  ],
}

/**
 * Determines the variant (idle, underutilized, purchasePlanning) from category name
 */
export function getVariantFromCategory(categoryName: string): string {
  // Idle patterns
  if (
    categoryName.startsWith('IDLE_') ||
    categoryName === 'COMPUTE' ||
    categoryName === 'NAT_GATEWAY' ||
    categoryName === 'RDS' ||
    categoryName === 'STORAGE' ||
    categoryName === 'NETWORK' ||
    categoryName === 'ELASTIC_IP' ||
    categoryName === 'SNAPSHOT' ||
    categoryName === 'DYNAMO_DB' ||
    categoryName === 'S3' ||
    categoryName === 'CDN' ||
    categoryName === 'LOAD_BALANCER' ||
    categoryName === 'AZ_APP_SERVICE'
  ) {
    return 'idle'
  }

  // Underutilized patterns
  if (categoryName.startsWith('UNDERUTILIZED_')) {
    return 'underutilized'
  }

  // Purchase Planning patterns
  if (categoryName.startsWith('PURCHASE_PLANNING_')) {
    return 'purchasePlanning'
  }

  // BigQuery patterns
  if (categoryName.startsWith('BIGQUERY_')) {
    return 'bigquery'
  }

  // SKU Analysis
  if (categoryName === 'SKU_ANALYSIS') {
    return 'skuAnalysis'
  }

  return 'other'
}

/**
 * Get all valid service names
 */
export function getValidServices(): string[] {
  return Object.keys(SERVICE_CATEGORIES_MAP)
}

/**
 * Check if a service is valid
 */
export function isValidService(service: string): boolean {
  return service in SERVICE_CATEGORIES_MAP
}

/**
 * Human-readable display names for services
 */
export const SERVICE_DISPLAY_NAMES: Record<string, string> = {
  NAT_GATEWAY: 'NAT Gateway',
  RDS: 'RDS',
  REDSHIFT: 'Redshift',
  VM: 'VM (EC2 / Azure VM / GCE VM)',
  VOLUME: 'Volumes',
  ELASTICACHE: 'AWS ElastiCache',
  AZURE_CACHE: 'Azure Redis Cache',
  MEMORYSTORE: 'GCP Memorystore',
  SYNAPSE_ANALYTICS: 'Azure Synapse Analytics',
  DYNAMO_DB: 'DynamoDB',
  S3: 'S3',
  ECS: 'ECS',
  K8S_NODE: 'Kubernetes Nodes',
  OPENSEARCH: 'OpenSearch',
  AZ_APP_SERVICE: 'Azure App Service',
  LOAD_BALANCER: 'Load Balancer',
  AWS_ELASTIC_BEANSTALK: 'AWS Elastic Beanstalk',
  BIGQUERY: 'BigQuery',
  CDN: 'Content Delivery Network',
  ELASTIC_IP: 'Elastic IP',
  SNAPSHOT: 'Snapshots',
  NETWORK: 'Network Traffic',
  SKU_ANALYSIS: 'SKU Analysis',
  CLOUD_FUNCTION: 'Cloud Functions',
  BLOB_STORAGE: 'Azure Blob Storage',
  GCS: 'Google Cloud Storage',
  DATA_TRANSFER: 'Data Transfer',
  SNOWFLAKE: 'Snowflake',
  DATABRICKS_CLUSTER: 'Databricks Cluster',
  AZURE_DATA_FACTORY: 'Azure Data Factory',
  AZURE_MYSQL: 'Azure Database for MySQL',
  AZURE_SQL: 'Azure SQL',
  AZURE_SYNAPSE: 'Azure Synapse',
  AZURE_LOGIC_APPS: 'Azure Logic Apps',
  AMAZON_CLOUDWATCH: 'Amazon CloudWatch',
}

/**
 * Get display name for a service
 */
export function getServiceDisplayName(serviceId: string): string {
  return SERVICE_DISPLAY_NAMES[serviceId] || serviceId
}

/**
 * Get the group a service belongs to
 */
export function getServiceGroup(serviceId: string): ServiceGroupDefinition | undefined {
  return SERVICE_GROUPS.find((group) => group.services.includes(serviceId))
}

/**
 * Map generic category names to their specific recommendation subTypes
 * Some services use generic names like "COMPUTE" or "STORAGE" that need expansion
 */
export const GENERIC_CATEGORY_TO_SUBTYPES: Record<string, string[]> = {
  COMPUTE: [
    'IDLE_VM',
    'IdleVmRecommender', // Cloud provider name
  ],
  STORAGE: [
    'IDLE_PD',
    'IdlePdRecommender',
    'IDLE_IMAGE',
    'IdleImageRecommender',
  ],
}

/**
 * Expand generic categories to specific subTypes
 */
export function expandGenericCategories(categories: string[]): string[] {
  const expanded: string[] = []

  for (const category of categories) {
    expanded.push(category)

    // If it's a generic category, add its specific subTypes
    if (GENERIC_CATEGORY_TO_SUBTYPES[category]) {
      expanded.push(...GENERIC_CATEGORY_TO_SUBTYPES[category])
    }
  }

  return [...new Set(expanded)]
}

/**
 * Convert service group IDs to all their categories/subTypes
 * @param groupIds Array of service group IDs (e.g., ["compute", "storage"])
 * @returns Array of all category/subType strings for all services in those groups
 */
export function getCategoriesFromServiceGroups(groupIds: string[]): string[] {
  const allCategories: string[] = []

  for (const groupId of groupIds) {
    // Find the group definition
    const group = SERVICE_GROUPS.find((g) => g.groupId === groupId)
    if (!group) continue

    // For each service in the group, get all its categories
    for (const serviceId of group.services) {
      const categories = SERVICE_CATEGORIES_MAP[serviceId]
      if (categories && categories.length > 0) {
        allCategories.push(...categories)
      }
    }
  }

  // Expand generic categories
  const expanded = expandGenericCategories(allCategories)

  // Remove duplicates
  return [...new Set(expanded)]
}

/**
 * Validate service group IDs
 */
export function isValidServiceGroup(groupId: string): boolean {
  return SERVICE_GROUPS.some((group) => group.groupId === groupId)
}

/**
 * Get the service group ID for a given subType
 * @param subType The recommendation subType (e.g., "IDLE_VM", "SPOT", "IDLE_RDS")
 * @param resourceTypeName Optional resource type name from jobInfo (e.g., "IdleVmRecommender")
 * @returns The service group ID (e.g., "compute", "storage", "databases") or null if not found
 */
export function getServiceGroupForSubType(
  subType: string | null | undefined,
  resourceTypeName?: string | null,
): string | null {
  if (!subType && !resourceTypeName) {
    return null
  }

  const typeToCheck = subType || resourceTypeName
  if (!typeToCheck) {
    return null
  }

  // Check each service in SERVICE_CATEGORIES_MAP
  for (const [serviceId, categories] of Object.entries(SERVICE_CATEGORIES_MAP)) {
    // Check if subType matches any category (including expanded generic categories)
    const expandedCategories = expandGenericCategories(categories)
    
    if (expandedCategories.includes(typeToCheck)) {
      // Find which service group contains this service
      const group = getServiceGroup(serviceId)
      if (group) {
        return group.groupId
      }
    }
  }

  // Also check generic category expansions
  for (const [genericCategory, specificSubTypes] of Object.entries(
    GENERIC_CATEGORY_TO_SUBTYPES,
  )) {
    if (specificSubTypes.includes(typeToCheck)) {
      // Find which service has this generic category
      for (const [serviceId, categories] of Object.entries(SERVICE_CATEGORIES_MAP)) {
        if (categories.includes(genericCategory)) {
          const group = getServiceGroup(serviceId)
          if (group) {
            return group.groupId
          }
        }
      }
    }
  }

  return null
}
