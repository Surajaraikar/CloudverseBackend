import { CloudProvider } from './../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceTypeEnum } from '../common/enums/resource-types.enum'
import { PrismaResourceDataDetail } from '../common/types/cloud-resource-detail.d'
import {
  ASSET_DETAILS,
  AssetDetailFields,
} from '../common/constants/asset-details.constant'
import CeHostDetailTransform from '../common/transforms/asset-details/host-detail.transform'
import CeImageDetailTransform from '../common/transforms/asset-details/image-detail.transform'
import CeSubnetDetailTransform from '../common/transforms/asset-details/subnet-detail.transform'
import CeVolumeDetailTransform from '../common/transforms/asset-details/volume-detail.transform'
import CeNetworkDetailTransform from '../common/transforms/asset-details/network-detail.transform'
import CeSnapshotDetailTransform from '../common/transforms/asset-details/snapshot-detail.transform'
import CeFirewallDetailTransform from '../common/transforms/asset-details/firewall-detail.transform'
import CeInstanceDetailTransform from '../common/transforms/asset-details/instance-detail.transform'
import CeElasticIpDetailTransform from '../common/transforms/asset-details/elastic-ip-detail.transform'
import CeSpotInstanceDetailTransform from '../common/transforms/asset-details/spot-instance-detail.transform'
import CeLoadBalancerDetailTransform from '../common/transforms/asset-details/load-balancer-detail.transform'
import CeSecurityGroupDetailTransform from '../common/transforms/asset-details/security-group-detail.transform'
import CeNetworkInterfaceDetailTransform from '../common/transforms/asset-details/network-interface-detail.transform'
import CeReservedInstanceDetailTransform from '../common/transforms/asset-details/reserved-instance-detail.transform'
import StorageObjectDetailTransform from '../common/transforms/asset-details/storage-object-detail.transform'
import StorageFileDetailTransform from '@common/transforms/asset-details/storage-file-detail.transform'
import CeApplicationLoadBalancerDetailTransform from '@common/transforms/asset-details/application-load-balancer-detail.transform'
import RdsDetailsTransform from '../common/transforms/asset-details/rds-detail.transform'
import LoadBalancerElasticIpDetailsTransform from '../common/transforms/asset-details/load-balancers-elastic-ips-detail.transform'
import CeServerLoadBalancerDetailTransform from '@common/transforms/asset-details/server-load-balancer-detail.transform'
import NetworkLoadBalancerDetailTransform from '@common/transforms/asset-details/network-load-balancer-detail.transform'
import NetworkHealthCheckDetailTransform from '@common/transforms/asset-details/network/health-check.transform'
import NetworkHostedZoneDetailTransform from '@common/transforms/asset-details/network/hosted-zone-detail.transform'
import NetworkResolverRuleDetailTransform from '@common/transforms/asset-details/network/resolver-rule.transform'
import NetworkResolverEndpointDetailTransform from '@common/transforms/asset-details/network/resolver-endpoint.transform'
import DynamoDBTableDetailTransform from '@common/transforms/asset-details/database/dynamodb-table-detail.transform'
import RdsInstanceDetailsTransform from '@common/transforms/asset-details/rds-instance-detail.transform'
import RdsDbSubnetGroupDetailsTransform from '@common/transforms/asset-details/database/rds-db-subnet-group-detail.transform'
import DnsPublicDetailTransform from '../common/transforms/asset-details/dns-public-detail.transform'
import DnsPrivateDetailTransform from '../common/transforms/asset-details/dns-private-detail.transform'
import MongoDetailsTransform from '../common/transforms/asset-details/mongo-detail.transform'
import CassandraDetailsTransform from '../common/transforms/asset-details/cassandra-detail.transform'
import InfluxDetailsTransform from '../common/transforms/asset-details/influx-detail.transform'
import RedisDetailsTransform from '../common/transforms/asset-details/redis-detail.transform'
import DdsDetailsTransform from '../common/transforms/asset-details/dds-detail.transform'
import GaussDetailsTransform from '../common/transforms/asset-details/gauss-detail.transform'
import WebApplicationFirewallDetailsTransform from '../common/transforms/asset-details/web-application-firewall-detail.transform'
import MySqlDbInstanceDetailsTransform from '@common/transforms/asset-details/mysqldb-instance-detail.transform'
import MariaDbDetailsTransform from '@common/transforms/asset-details/mariadb-detail.transform'
import BlobStorageDetailsTransform from '../common/transforms/asset-details/blob-storage-detail.transform'
import DataShareDetailsTransform from '../common/transforms/asset-details/data-share-detail.transform'
import SqlDbDetailsTransform from '@common/transforms/asset-details/sqldb-detail.transform'
import SqlUserDetailTransform from '@common/transforms/asset-details/sql-user-detail.transform'
import BucketStorageDetailTransform from '@common/transforms/asset-details/bucket-storage-detail.transform'
import BigQueryDatasetDetailTransform from '@common/transforms/asset-details/bigquery-dataset-detail.transform'
import BigQueryTableDetailTransform from '@common/transforms/asset-details/bigquery-table-detail.transform'
import NetworkDomainDetailTransform from '@common/transforms/asset-details/network/network-domain.transform'
import StorageGlacierVaultDetailTransform from '@common/transforms/asset-details/storage/storage-glacier-vault.transform'
import GlobalAddressDetailTransform from '@common/transforms/asset-details/global-address-detail.transform'
import PubSubDetailTransform from '@common/transforms/asset-details/pub-sub-detail.transform'
import DatabaseCosmosDBDetailTransform from '@common/transforms/asset-details/database/cosmos-db-detail.transform'
import SQLManagedInstanceDetailTransform from '../common/transforms/asset-details/sql-managed-instance-detail.transform'
import DatabasePostgreSQLDetailsTransform from '@common/transforms/asset-details/database/postgresql-detail.transform'
import SqlVirtualMachineDetailTransform from '../common/transforms/asset-details/sql-virtual-machine-detail.transform'
import DatabaseSQLInstanceDetailsTransform from '@common/transforms/asset-details/database/sql-database-instance-detail.transform'
import BackEndDetailTransform from '@common/transforms/asset-details/backend-detail.transform'
import PlatformMQBrokerDetailTransform from '@common/transforms/asset-details/platform/mq-broker.transform'
import PlatformMQConfigurationDetailTransform from '@common/transforms/asset-details/platform/mq-configuration.transform'
import RdsClusterParamGroupDetailsTransform from '@common/transforms/asset-details/rds-cluster-param-group-detail.transform'
import RdsParamGroupDetailsTransform from '@common/transforms/asset-details/rds-param-group-detail.transform'
import CeLBTargetGroupDetailTransform from '@common/transforms/asset-details/load-balancer-target-group-detail.transform'
import RdsDbSnapshotDetailsTransform from '@common/transforms/asset-details/database/rds-db-snapshot.transform'
import AwsDbElastiCacheDisplayTransform from '@common/transforms/aws/db-elastic-cache-cluster.display.transform'
import RdsEventSubscriptionDetailsTransform from '@common/transforms/asset-details/database/rds-event-subscription-detail.transform'
import RdsDbClusterSnapshotDetailsTransform from '@common/transforms/asset-details/database/rds-db-cluster-snapshot.transform'
import RdsDbSecurityGroupDetailsTransform from '@common/transforms/asset-details/database/rds-db-security-group-detail.transform'
import AwsDbElastiCacheDetailTransform from '@common/transforms/aws/db-elastic-cache-snapshot.details.transform'
import AwsDbElastiBeanstalkApplicationDetailTransform from '@common/transforms/aws/platform-elastic-beanstalk-application.detail.transform'
import PlatformDatabaseClusterDetailTransform from '@common/transforms/asset-details/platform/database-cluster.transform'
import RdsDBOptionGroupTransform from '@common/transforms/asset-details/rds-db-option-group.transform'
import RdsDBReservedInstanceTransform from '@common/transforms/asset-details/rds-db-reserved-instance.transform'
import ComputeApplicationDetailTransform from '@common/transforms/asset-details/compute/application.transform'
import AwsDbElastiBeanstalkVersionDetailTransform from '@common/transforms/aws/platform-elastic-beanstalk-version.detail.transform'
import DatabasePlatformDetailTransform from '@common/transforms/asset-details/db-database-detail.transform'
import AwsDbElastiBeanstalkConfigTemplateDetailTransform from '@common/transforms/aws/platform-elastic-beanstalk-config-template.detail.transform'
import AwsDbElastiBeanstalkEnvDetailTransform from '@common/transforms/aws/platform-elastic-beanstalk-env.detail.transform'
import PlatformDatabaseConnectionPoolDetailTransform from '@common/transforms/asset-details/platform/database-connection-pool.transform'
import ContainerK8sClusterDetailTransform from '@common/transforms/asset-details/container-k8s-cluster.transform'
import PlatformMediapackageAssetDetailTransform from '@common/transforms/asset-details/platform/mediapackage-asset.transform'
import PlatformMediapackageChannelDetailTransform from '@common/transforms/asset-details/platform/mediapackage-channel.transform'
import PlatformMediapackageOriginEndpointDetailTransform from '@common/transforms/asset-details/platform/mediapackage-origin-endpoint.transform'
import AwsCloudFrontDistributionDisplayTransform from '@common/transforms/aws/dns-cloudfront-distribution.display.transform'
import AwsCloudFrontStreamingDistributionDisplayTransform from '@common/transforms/aws/dns-cloudfront-streaming-distribution.display.transform'
import AwsPlatformElementalMediaLiveChannelDisplayTransform from '@common/transforms/aws/platform-elemental-medialive-channel.display.transform'
import AwsPlatformElementalMediaLiveInputDisplayTransform from '@common/transforms/aws/platform-elemental-medialive-input.display.transform'
import AwsPlatformElementalMediaLiveInputSecurityGroupDisplayTransform from '@common/transforms/aws/platform-elemental-medialive-input-security-group.display.transform'
import AwsPlatformElementalMediaConnectFlowDisplayTransform from '@common/transforms/aws/platform-elemental-mediaconnect-flow.display.transform'
import AwsPlatformElementalMediaStoreContainerDisplayTransform from '@common/transforms/aws/platform-elemental-mediastore-container.display.transform'
import AwsPlatformElementalMediaTailorPlaybackConfigurationDisplayTransform from '@common/transforms/aws/platform-elemental-mediatailor-playback-configuration.display.transform'
import PlatformMediapackagePackagingConfigurationDetailTransform from '@common/transforms/asset-details/platform/mediapackage-packaging-configuration.transform'
import PlatformMediaPackagePackagingGroupDetailTransform from '@common/transforms/asset-details/platform/mediapackage-packaging-group.transform'
import PlatformKmsAliasDetailTransform from '@common/transforms/asset-details/platform/kms-alias.transform'
import PlatformKmsKeyDetailTransform from '@common/transforms/asset-details/platform/kms-key.transform'
import PlatformEcsClusterDetailTransform from '@common/transforms/asset-details/platform/ecs-cluster.transform'
import PlatformEcsServiceDetailTransform from '@common/transforms/asset-details/platform/ecs-service.transform'
import PlatformEcsTaskDetailTransform from '@common/transforms/asset-details/platform/ecs-task.transform'
import PlatformEcsTaskDefinitionDetailTransform from '@common/transforms/asset-details/platform/ecs-task-definition.transform'
import PlatformEcsContainerInstanceDetailTransform from '@common/transforms/asset-details/platform/ecs-container-instance.transform'
import StringUtils from './string.utils'
import { PrismaService } from '@modules/prisma/prisma.service'
import { TagType } from '@prisma/client'

namespace AssetDetailUtils {
  export const renderAssetDetails = (
    resourceType: string,
    assetDetails: any,
  ) => {
    return (
      (ASSET_DETAILS[resourceType] &&
        ASSET_DETAILS[resourceType].map((item, index) => ({
          title: AssetDetailFields[item],
          key: item,
          order: index + 1,
          value: assetDetails[item]?.toString() ? assetDetails[item] : null,
          group: '',
        }))) ||
      AssetDetailUtils.customRenderAssetDetails(assetDetails)
    )
  }

  export const customRenderAssetDetails = (assetDetails: any) => {
    return Object.keys(assetDetails).map((item, index) => ({
      title: StringUtils.camelCaseToWords(item),
      key: item,
      order: index + 1,
      value: assetDetails[item]?.toString() ? assetDetails[item] : null,
      group: '',
    }))
  }

  export const AssetDetailTransform = (
    resourceType: string,
    resourceData: PrismaResourceDataDetail,
  ) => {
    switch (resourceType) {
      case ResourceTypeEnum.CE_INSTANCE: {
        return CeInstanceDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_HOST: {
        return CeHostDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_IMAGE: {
        return CeImageDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_NETWORK_INTERFACE: {
        return CeNetworkInterfaceDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_RESERVED_INSTANCE: {
        return CeReservedInstanceDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_SECURITY_GROUP: {
        return CeSecurityGroupDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_SNAPSHOT: {
        return CeSnapshotDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_ELASTIC_IP: {
        return CeElasticIpDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_FIREWALL: {
        return CeFirewallDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_SPOT_INSTANCE: {
        return CeSpotInstanceDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_SUBNET: {
        return CeSubnetDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_VOLUME: {
        return CeVolumeDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_NETWORK: {
        return CeNetworkDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_LOAD_BALANCER: {
        const {
          jobInfo: {
            integration: { provider },
          },
        } = resourceData
        switch (provider) {
          case CloudProvider.ALC:
            return CeServerLoadBalancerDetailTransform(resourceData)
          default:
            return CeLoadBalancerDetailTransform(resourceData)
        }
      }
      case ResourceTypeEnum.CE_APPLICATION: {
        return ComputeApplicationDetailTransform(resourceData)
      }
      case ResourceTypeEnum.OBJECT_BUCKET: {
        return BucketStorageDetailTransform(resourceData)
      }
      case ResourceTypeEnum.STORAGE_OBJECT: {
        return StorageObjectDetailTransform(resourceData)
      }
      case ResourceTypeEnum.STORAGE_FILE: {
        return StorageFileDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_HEALTH_CHECK: {
        return NetworkHealthCheckDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_HOSTED_ZONE: {
        return NetworkHostedZoneDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_RESOLVER_RULE: {
        return NetworkResolverRuleDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_RESOLVER_ENDPOINT: {
        return NetworkResolverEndpointDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION: {
        return CeApplicationLoadBalancerDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_MONGO: {
        return MongoDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_CASSANDRA: {
        return CassandraDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_INFLUX: {
        return InfluxDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_REDIS: {
        return RedisDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_SUBNET_GROUP: {
        return RdsDbSubnetGroupDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_EVENT_SUBSCRIPTION: {
        return RdsEventSubscriptionDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_SECURITY_GROUP: {
        return RdsDbSecurityGroupDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS: {
        return RdsDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_SNAPSHOT: {
        return RdsDbSnapshotDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_CLUSTER_SNAPSHOT: {
        return RdsDbClusterSnapshotDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_DDS: {
        return DdsDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_GAUSSDB: {
        return GaussDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_SQL_DATABASE: {
        return SqlDbDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_MYSQL: {
        return MySqlDbInstanceDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_MARIADB: {
        return MariaDbDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_DYNAMODB_TABLE: {
        return DynamoDBTableDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_INSTANCE: {
        return RdsInstanceDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_COSMOSDB: {
        return DatabaseCosmosDBDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_SQL_MANAGED_INSTANCE: {
        return SQLManagedInstanceDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_SQL_VIRTUAL_MACHINE: {
        return SqlVirtualMachineDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_POSTGRESQL: {
        return DatabasePostgreSQLDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_SQL: {
        return DatabaseSQLInstanceDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.STORAGE_BLOB: {
        return BlobStorageDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.STORAGE_DATA_SHARE: {
        return DataShareDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_SQL_USER: {
        return SqlUserDetailTransform(resourceData)
      }
      case ResourceTypeEnum.BIGQUERY_DATASET: {
        return BigQueryDatasetDetailTransform(resourceData)
      }
      case ResourceTypeEnum.BIGQUERY_TABLE: {
        return BigQueryTableDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_DNS_PUBLIC: {
        return DnsPublicDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_DNS_PRIVATE: {
        return DnsPrivateDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_DOMAIN: {
        return NetworkDomainDetailTransform(resourceData)
      }
      case ResourceTypeEnum.STORAGE_GLACIER_VAULT: {
        return StorageGlacierVaultDetailTransform(resourceData)
      }
      case ResourceTypeEnum.NETWORK_WEB_APPLICATION_FIREWALL: {
        return WebApplicationFirewallDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.CE_LOAD_BALANCER_ELASTIC_IP: {
        return LoadBalancerElasticIpDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK: {
        return NetworkLoadBalancerDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_GLOBAL_ADDRESS: {
        return GlobalAddressDetailTransform(resourceData)
      }
      case ResourceTypeEnum.PUB_SUB: {
        return PubSubDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CE_BACKEND: {
        return BackEndDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_CLUSTER_PARAM_GROUP: {
        return RdsClusterParamGroupDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_PARAM_GROUP: {
        return RdsParamGroupDetailsTransform(resourceData)
      }
      case ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP: {
        return CeLBTargetGroupDetailTransform(resourceData)
      }
      case ResourceTypeEnum.MQ_BROKER: {
        return PlatformMQBrokerDetailTransform(resourceData)
      }
      case ResourceTypeEnum.MQ_CONFIGURATION: {
        return PlatformMQConfigurationDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DATABASE_CLUSTER: {
        return PlatformDatabaseClusterDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_ELASTICACHE: {
        return AwsDbElastiCacheDisplayTransform(resourceData)
      }
      case ResourceTypeEnum.DB_ELASTICACHE_SNAPSHOT: {
        return AwsDbElastiCacheDetailTransform(resourceData)
      }
      case ResourceTypeEnum.ELASTIC_BEANSTALK: {
        return AwsDbElastiBeanstalkApplicationDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_OPTION_GROUP: {
        return RdsDBOptionGroupTransform(resourceData)
      }
      case ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE: {
        return RdsDBReservedInstanceTransform(resourceData)
      }
      case ResourceTypeEnum.ELASTIC_BEANSTALK_VERSION: {
        return AwsDbElastiBeanstalkVersionDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DATABASE_PLATFORM: {
        return DatabasePlatformDetailTransform(resourceData)
      }
      case ResourceTypeEnum.ELASTIC_BEANSTALK_CONFIG_TEMPLATE: {
        return AwsDbElastiBeanstalkConfigTemplateDetailTransform(resourceData)
      }
      case ResourceTypeEnum.ELASTIC_BEANSTALK_ENV: {
        return AwsDbElastiBeanstalkEnvDetailTransform(resourceData)
      }
      case ResourceTypeEnum.DATABASE_CONNECTION_POOL: {
        return PlatformDatabaseConnectionPoolDetailTransform(resourceData)
      }
      case ResourceTypeEnum.CONTAINER_K8S_CLUSTER: {
        return ContainerK8sClusterDetailTransform(resourceData)
      }
      case ResourceTypeEnum.MEDIAPACKAGE_CHANNEL: {
        return PlatformMediapackageChannelDetailTransform(resourceData)
      }
      case ResourceTypeEnum.MEDIAPACKAGE_ORIGIN_ENDPOINT: {
        return PlatformMediapackageOriginEndpointDetailTransform(resourceData)
      }
      case ResourceTypeEnum.MEDIAPACKAGE_ASSET: {
        return PlatformMediapackageAssetDetailTransform(resourceData)
      }
      case ResourceTypeEnum.MEDIAPACKAGE_PACKAGING_CONFIGURATION: {
        return PlatformMediapackagePackagingConfigurationDetailTransform(
          resourceData,
        )
      }
      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION: {
        return AwsCloudFrontDistributionDisplayTransform(resourceData)
      }
      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_STREAMING_DISTRIBUTION: {
        return AwsCloudFrontStreamingDistributionDisplayTransform(resourceData)
      }
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_CHANNEL: {
        return AwsPlatformElementalMediaLiveChannelDisplayTransform(
          resourceData,
        )
      }
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT: {
        return AwsPlatformElementalMediaLiveInputDisplayTransform(resourceData)
      }
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP: {
        return AwsPlatformElementalMediaLiveInputSecurityGroupDisplayTransform(
          resourceData,
        )
      }
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIACONNECT_FLOW: {
        return AwsPlatformElementalMediaConnectFlowDisplayTransform(
          resourceData,
        )
      }
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIASTORE_CONTAINER: {
        return AwsPlatformElementalMediaStoreContainerDisplayTransform(
          resourceData,
        )
      }
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIATAILOR_PLAYBACK_CONFIGURATION: {
        return AwsPlatformElementalMediaTailorPlaybackConfigurationDisplayTransform(
          resourceData,
        )
      }
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIAPACKAGE_PACKAGING_GROUP: {
        return PlatformMediaPackagePackagingGroupDetailTransform(resourceData)
      }
      case ResourceTypeEnum.AWS_KMS_ALIAS: {
        return PlatformKmsAliasDetailTransform(resourceData)
      }
      case ResourceTypeEnum.AWS_KMS_KEY: {
        return PlatformKmsKeyDetailTransform(resourceData)
      }
      case ResourceTypeEnum.AWS_ECS_CLUSTER: {
        return PlatformEcsClusterDetailTransform(resourceData)
      }
      case ResourceTypeEnum.AWS_ECS_SERVICE: {
        return PlatformEcsServiceDetailTransform(resourceData)
      }
      case ResourceTypeEnum.AWS_ECS_TASK: {
        return PlatformEcsTaskDetailTransform(resourceData)
      }
      case ResourceTypeEnum.AWS_ECS_TASK_DEFINITION: {
        return PlatformEcsTaskDefinitionDetailTransform(resourceData)
      }
      case ResourceTypeEnum.AWS_ECS_CONTAINER_INSTANCE: {
        return PlatformEcsContainerInstanceDetailTransform(resourceData)
      }
      default:
        return AssetDetailUtils.transformVariantDetails(resourceData)
    }
  }

  export const transformVariantDetails = (resourceData) => {
    try {
      const detailsObject = {}
      const { variant, provider } = resourceData
      let jsonData = {}
      switch (provider) {
        case CloudProvider.GCP: {
          const { data } = variant
          jsonData = JSON.parse(data)
          break
        }
        default: {
          jsonData = variant
        }
      }
      for (const key of Object.keys(jsonData)) {
        // Hide some fields
        if (key in ['name']) {
          continue
        }
        if (typeof jsonData[key] === 'string') {
          detailsObject[key] = jsonData[key]
        }
      }
      return detailsObject
    } catch (e) {
      console.error(e)
    }
  }

  export async function getAllocatedTags(
    resourceId: number,
    prisma: PrismaService,
  ): Promise<string[]> {
    const userDefinedTagMapping = await prisma.tagMapping.findMany({
      where: {
        resourceDataId: resourceId,
        tag: {
          type: TagType.USER_DEFINE,
        },
      },
      include: {
        tag: true,
      },
    })

    const transformedTags = userDefinedTagMapping.map(
      (tagMapping) => `${tagMapping.tag.key} = ${tagMapping.tag.value}`,
    )
    return transformedTags
  }

  export const getTagValueFromVariant = (
    provider: string,
    variant: any,
  ): string[] => {
    switch (provider) {
      case CloudProvider.AWS: {
        if (!variant?.Tags && !variant?.TagList) {
          return []
        }
        if (variant?.Tags && !Array.isArray(variant?.Tags)) {
          // Tags type Object
          return (
            Object.keys(variant?.Tags).map((key) => variant?.Tags[key]) || []
          )
        }

        if (variant?.TagList && !Array.isArray(variant?.TagList)) {
          // Tags type Object
          return (
            Object.keys(variant?.TagList).map((key) => variant?.TagList[key]) ||
            []
          )
        }

        const awsTags = variant?.TagList || variant?.Tags
        return awsTags?.map((i) => `${i.Key} = ${i.Value}`) || []
      }
      case CloudProvider.GCP: {
        return Object.values(variant?.labels || {})
      }
      case CloudProvider.AZURE: {
        return Object.values(variant?.tags || {})
      }
      case CloudProvider.DO: {
        return variant?.tags || []
      }
      case CloudProvider.HUAWEI: {
        const tags = variant?.tags
        if (tags && tags.length > 0) {
          if (typeof tags[0] === 'string') {
            return tags
          }
          if (typeof tags[0] === 'object') {
            return tags.map((i) => i.value)
          }
        }
        return []
      }
      case CloudProvider.TCC: {
        return variant?.Tags?.map((i) => i.Value ?? i.TagValue) || []
      }
      case CloudProvider.ALC: {
        return variant?.tags?.tag?.map((i) => i?.tagValue || i?.value) || []
      }
      default:
        return []
    }
  }
}

export default AssetDetailUtils
