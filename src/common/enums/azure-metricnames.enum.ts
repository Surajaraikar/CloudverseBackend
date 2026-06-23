export enum AZURE_METRIC_NAMES {
  PERCENTAGE_CPU = 'Percentage CPU',
  NETWORK_IN_TOTAL = 'Network In Total',
  NETWORK_OUT_TOTAL = 'Network Out Total',
  DISK_READ_BYTES = 'Disk Read Bytes',
  DISK_WRITE_BYTES = 'Disk Write Bytes',
  DISK_READ_OPS = 'Disk Read Operations/Sec',
  DISK_WRITE_OPS = 'Disk Write Operations/Sec',
  AVAILABLE_MEMORY_BYTES = 'Available Memory Bytes',

  DISK_USED_PERCENT = 'DISK_USED_PERCENT',
  DISK_THROUGHPUT = 'DISK_THROUGHPUT',

  // DISK ref: https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/metrics-supported#microsoftcomputedisks
  COMPOSITE_DISK_READ_BYTES = 'Composite Disk Read Bytes/sec',
  COMPOSITE_DISK_WRITE_BYTES = 'Composite Disk Write Bytes/sec',
  COMPOSITE_DISK_READ_IOPS = 'Composite Disk Read Operations/sec',
  COMPOSITE_DISK_WRITE_IOPS = 'Composite Disk Write Operations/sec',
  COMPOSITE_DISK_READ_IOPS_PERCENT = 'Composite Disk Read Operations/sec',
  COMPOSITE_DISK_WRITE_IOPS_PERCENT = 'Composite Disk Write Operations/sec',

  LOAD_BALANCER_BYTE_COUNT = 'ByteCount',
  LOAD_BALANCER_SNAT_CONNECTION_COUNT = 'SnatConnectionCount',

  // https://learn.microsoft.com/en-us/azure/azure-monitor/reference/supported-metrics/microsoft-storage-storageaccounts-metrics
  STORAGE_ACCOUNT_USED_CAPACITY = 'UsedCapacity',
  STORAGE_ACCOUNT_TRANSACTIONS = 'Account_Transactions',
  STORAGE_ACCOUNT_INGRESS = 'Account_Ingress',
  STORAGE_ACCOUNT_EGRESS = 'Account_Egress',
  STORAGE_ACCOUNT_SUCCESS_SERVER_LATENCY = 'Account_SuccessServerLatency',
  STORAGE_ACCOUNT_SUCCESS_E2E_LATENCY = 'Account_SuccessE2ELatency',
  STORAGE_ACCOUNT_AVAILABILITY = 'Account_Availability',

  // https://learn.microsoft.com/en-us/azure/azure-monitor/reference/supported-metrics/microsoft-storage-storageaccounts-blobservices-metrics
  STORAGE_BLOB_CAPACITY = 'BlobCapacity',
  STORAGE_BLOB_COUNT = 'BlobCount',
  STORAGE_BLOB_PROVISIONED_SIZE = 'BlobProvisionedSize',
  STORAGE_BLOB_CONTAINER_COUNT = 'ContainerCount',
  STORAGE_BLOB_INDEX_CAP = 'IndexCapacity',
  STORAGE_BLOB_TRANSACTIONS = 'Transactions',
  STORAGE_BLOB_INGRESS = 'Ingress',
  STORAGE_BLOB_EGRESS = 'Egress',
  STORAGE_BLOB_SUCCESS_SERVER_LATENCY = 'SuccessServerLatency',
  STORAGE_BLOB_SUCCESS_E2E_LATENCY = 'SuccessE2ELatency',
  STORAGE_BLOB_AVAILABILITY = 'Availability',

  RDS_CPU_UTILIZATION = 'rds_cpu_percent',
  RDS_MEMORY_UTILIZATION = 'rds_sqlserver_process_memory_percent',
  RDS_DATABASE_CONNECTION = 'rds_connection_successful',
  RDS_READ_CONSUMPTION = 'rds_physical_data_read_percent',
  RDS_WRITE_CONSUMPTION = 'rds_log_write_percent',
  RDS_NETWORK_EGRESS = 'rds_network_bytes_egress',
  RDS_NETWORK_INGRESS = 'rds_network_bytes_ingress',
  RDS_AZURE_MEMORY_UTILIZATION = 'sqlserver_process_memory_percent',

  // K8S
  K8S_NODE_CPU_UTILIZATION = 'node_cpu_usage_percentage',
  K8S_NODE_MEMORY_UTILIZATION = 'node_memory_rss_percentage',

  // Azure app services
  AZURE_APP_SERVICE_CPU_PERCENTAGE = 'CpuPercentage',
  AZURE_APP_SERVICE_MEMORY_PERCENTAGE = 'MemoryPercentage',

  // Azure SQL Database metrics
  AZURE_SQL_CPU_PERCENT = 'cpu_percent',
  AZURE_SQL_PHYSICAL_DATA_READ_PERCENT = 'physical_data_read_percent',
  AZURE_SQL_LOG_WRITE_PERCENT = 'log_write_percent',
  AZURE_SQL_CONNECTION_SUCCESSFUL = 'connection_successful',
  AZURE_SQL_SESSIONS_COUNT = 'sessions_count',
  AZURE_SQL_MEMORY_USAGE_PERCENT = 'sqlserver_process_memory_percent',
}
