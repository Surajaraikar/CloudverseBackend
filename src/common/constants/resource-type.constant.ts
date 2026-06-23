import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

export const LIST_RESOURCE_CATEGORY_DISPLAY = ['COMPUTE', 'NETWORKING']
export const LIST_RESOURCE_TYPE_DISPLAY = [
  ResourceTypeEnum.CE_INSTANCE,
  ResourceTypeEnum.CE_VOLUME,
  ResourceTypeEnum.CE_NETWORK,
  ResourceTypeEnum.CE_ELASTIC_IP,
]

export const MOST_FAVORITE_RESOURCE_TYPE_MAP_LABEL = {
  [CostAnalyticCategoryEnum.EC2]: 'Instances',
  [CostAnalyticCategoryEnum.COMPUTE_ENGINE]: 'Instances',
  [CostAnalyticCategoryEnum.VIRTUAL_MACHINE]: 'Instances',
  [CostAnalyticCategoryEnum.COMPUTE]: 'Instances',
  [CostAnalyticCategoryEnum.STORAGE]: 'Snapshots',
  [CostAnalyticCategoryEnum.NETWORK]: 'Firewall',
  [CostAnalyticCategoryEnum.RDS]: 'Instances',
  [CostAnalyticCategoryEnum.LOAD_BALANCER]: 'Load Balancers',
  [CostAnalyticCategoryEnum.ARCHIVE_STORAGE]: 'Glacier Vault',
  [CostAnalyticCategoryEnum.FILE_STORAGE]: 'Files',
  [CostAnalyticCategoryEnum.DYNAMO_DB]: 'Tables',
  [CostAnalyticCategoryEnum.BIG_QUERY]: 'Tables',
  [CostAnalyticCategoryEnum.OBJECT_STORAGE]: 'Objects',
  [CostAnalyticCategoryEnum.NETWORK_INTERFACE]: 'Network Interface',
  [CostAnalyticCategoryEnum.VPC]: 'VPC',
  [CostAnalyticCategoryEnum.GLOBAL_ADDRESS]: 'Global Address',
  [CostAnalyticCategoryEnum.PUBLIC_DNS]: 'Public DNS',
  [CostAnalyticCategoryEnum.PRIVATE_DNS]: 'Private DNS',
  [CostAnalyticCategoryEnum.SQL_DATABASE]: 'SQL Database',
  [CostAnalyticCategoryEnum.PUBSUB]: 'Pubsub',
  [CostAnalyticCategoryEnum.ECS_EKS]: 'Kubernetes Cluster',
  [CostAnalyticCategoryEnum.GKE]: 'Kubernetes Cluster',
  [CostAnalyticCategoryEnum.AKS]: 'Kubernetes Cluster',
  [CostAnalyticCategoryEnum.CLUSTER]: 'Kubernetes Cluster',
  [CostAnalyticCategoryEnum.CLOUD_FRONT]: 'Distribution',
  [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_LIVE]: 'Channels',
  [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_TAILOR]: 'Playback configuration',
  [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_CONNECT]: 'Flows',
  [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_STORE]: 'Container',
  [CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_PACKAGE]: 'Channels',
  [CostAnalyticCategoryEnum.MQ]: 'MQ Configuration',
  [CostAnalyticCategoryEnum.UNKNOWN]: 'Unknown',
}
