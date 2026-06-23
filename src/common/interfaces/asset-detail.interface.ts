export interface AssetDetailInterface {
  // Display name of the asset
  title: string

  // The value of asset
  value: any

  order: number
  group?: string
  key: string

  /*
   * The resource ID of the asset/container/node/...
   */
  resourceId?: number
}

export interface BaseAssetDetailInterface {
  REGION?: string
  AVAILABILITY_ZONE?: string
  CREATED_ON: Date
  CREATED_BY: any
  UPDATED_ON: Date
  UPDATED_BY: any
}

export interface InstanceDetailInterface extends BaseAssetDetailInterface {
  INSTANCE_ID: string
  VCPU: string
  MEMORY: string
  CPU_PLATFORM: string
  MACHINE_TYPE: string
  DELETION_PROTECTION: string
  LAST_STARTED: string
}

export interface HostDetailInterface extends BaseAssetDetailInterface {
  HOST_ID: string
  AVAILABLE_CAPACITY: number
  HOST_RECOVERY: string
  AUTO_PLACEMENT: string
  AVAILABLE_VCPUS: number
}

export interface ImageDetailInterface extends BaseAssetDetailInterface {
  IMAGE_ID: string
  IMAGE_TYPE: string
  PLATFORM: string
  PUBLIC: string
  HYPERVISOR: string
  ARCHITECTURE: string
  SIZE: string
}

export interface NetworkInterfaceDetailInterface
  extends BaseAssetDetailInterface {
  VPC_ID: string
  MAC_ADDRESS: string
  PUBLIC_IP_ADDRESS: string
  PRIVATE_IP_ADDRESS: string
  PRIVATE_DNS_NAME: string
}

export interface ReservedInstanceDetailInterface
  extends BaseAssetDetailInterface {
  INSTANCE_ID: string
  INSTANCE_TYPE: string
  SCOPE: string
  STATE: string
  START: string
  END: string
  DURATION: number
  CURRENCY: string
  INSTANCE_COUNT: number
}

export interface SecurityGroupDetailInterface extends BaseAssetDetailInterface {
  VPC_ID: string
  GROUP_NAME: string
}

export interface SnapshotDetailInterface extends BaseAssetDetailInterface {
  SNAPSHOT_ID: string
  STORAGE_TIER: string
  VOLUME_SIZE: string
  ENCRYPTED: string
  SIZE: string
}

export interface ElasticIpDetailInterface extends BaseAssetDetailInterface {
  INSTANCE_ID: string
  DOMAIN: string
  PUBLIC_IP: number
  PRIVATE_IP: string
  ASSIGNED_STATUS: string
  POOL: string
  BORDER_GROUP: string
}

export interface FirewallDetailInterface extends BaseAssetDetailInterface {
  FIREWALL_ID: string
}

export interface SpotInstanceDetailInterface extends BaseAssetDetailInterface {
  INSTANCE_ID: string
  INSTANCE_TYPE: string
  SPOT_PRICE: string
  TYPE: string
}

export interface SubnetDetailInterface extends BaseAssetDetailInterface {
  SUBNET_ID: string
  CIDR_BLOCK: string
  AVAILABLE_IP_ADDRESS_COUNT: number
}

export interface VolumeDetailInterface extends BaseAssetDetailInterface {
  VOLUME_ID: string
  ENCRYPTED: string
  SIZE: string
}

export interface NetworkDetailInterface extends BaseAssetDetailInterface {
  VPC_ID: string
  CIDR_BLOCK: string
  IS_DEFAULT: string
}

export interface LoadBalancerSku {
  name: string
  tier: string
}

export interface FrontendIpConfiguration {
  id: string
  name: string
  subnet: string
  virtualNetworks: string
  privateIPAddress: string
  provisioningState: string
  addressVersion: string
  allocationMethod: string
  zones: string[]
}

export interface BackendAddressPool {
  id: string
  name: string
  vMSSInstancesAttached: string[]
}

export interface LoadBalancingRule {
  id: string
  name: string
  protocol: string
  frontendPort: number
  backendPort: number
  probe: string
  disableOutboundSnat: boolean
  enableTcpReset: boolean
  idleTimeoutInMinutes: number
}

export interface HealthProbe {
  id: string
  name: string
  port: number
  protocol: string
  requestPath: string
  threshold: number
  intervalInSeconds: number
}

export interface LoadBalancerDetailInterface extends BaseAssetDetailInterface {
  SCHEME: string
  IP_ADDRESS_SCHEME: string
  DNS_NAME: string
  SKU?: LoadBalancerSku
  FRONTEND_IP_CONFIGURATIONS?: FrontendIpConfiguration[]
  BACKEND_ADDRESS_POOLS?: BackendAddressPool[]
  LOAD_BALANCING_RULES?: LoadBalancingRule[]
  HEALTH_PROBES?: HealthProbe[]
}

export interface LBTargetGroupDetailInterface extends BaseAssetDetailInterface {
  TARGET_ID: string
  NAME: string
  VPC_ID: string
  TARGET_TYPE: string
}

export interface ApplicationLoadBalancerDetailInterface
  extends BaseAssetDetailInterface {
  LOAD_BALANCER_ID: string
  VPC_ID: string
  DNS_NAME: string
  ADDRESS_TYPE: string
  RESOURCE_GROUP_ID: string
  ADDRESS_ALLOCATED_MODE: string
  BUSSINESS_STATUS: string
}

export interface ServerLoadBalancerDetailInterface
  extends BaseAssetDetailInterface {
  LOAD_BALANCER_ID: string
  ADDRESS: string
  BANDWIDTH: number
  ADDRESS_TYPE: string
  NETWORK_TYPE: string
  SLAVE_ZONE_ID: string
  MASTER_ZONE_ID: string
  RESOURCE_GROUP_ID: string
  ADDRESS_IP_VERSION: string
  LOAD_BALANCER_SPEC: string
  PAY_TYPE: string
  INTERNET_CHARGE_TYPE_ALIAS: string
}

export interface NetworkLoadBalancerDetailInterface
  extends BaseAssetDetailInterface {
  LOAD_BALANCER_ID: string
  VPC_ID: string
  DNS_NAME: string
  ADDRESS_TYPE: string
  ADDRESS_IP_VERSION: string
  IPV6_ADDRESS_TYPE: string
  RESOURCE_GROUP_ID: string
  LOAD_BALANCER_TYPE: string
  CAPACITY_UNIT_COUNT: number
  BUSSINESS_STATUS: string
  PAY_TYPE: string
}

export interface SqlDatabaseDetailInterface extends BaseAssetDetailInterface {
  // TODO: add essential data field
  COLLATION?: string
  CHARSET?: string
  DB_ID: string
  INSTANCE_NAME: string
  DB_TYPE: string
}

export interface SqlUserDetailInterface extends BaseAssetDetailInterface {
  // TODO: add essential data field
  USER_ID: string
  DB_USER?: string
  DB_PASSWORD?: string
  DB_USER_TYPE?: string
}

export interface BucketStorageDetailInterface extends BaseAssetDetailInterface {
  // TODO: add essential data field
  STORAGE_ID: string
  LOCATION_TYPE?: string
  STORAGE_CLASS?: string
}

export interface BigQueryDatasetDetailInterface
  extends BaseAssetDetailInterface {
  // TODO: add essential data field
  DATASET_ID: string
}

export interface BigQueryTableDetailInterface extends BaseAssetDetailInterface {
  // TODO: add essential data field
  TABLE_ID: string
  NUM_ROWS?: number
  TABLE_SIZE?: number
}

export interface GlobalIPAddressInterface extends BaseAssetDetailInterface {
  INSTANCE_ID: string
  KIND: string
  IP_ADDRESS: string
  ADDRESS_TYPE: string
  SELF_LINK: string
}

export interface PubSubInterface extends BaseAssetDetailInterface {
  NAME: string
  MESSAGE_DURATION: string
}

export interface BackEndDetailInterface extends BaseAssetDetailInterface {
  BACKEND_ID: string
  NAME: string
  PORT: string
  PROTOCOL: string
  LOAD_BALANCING_SCHEME: string
}
