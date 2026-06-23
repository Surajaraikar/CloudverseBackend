import { TableDescription } from '@aws-sdk/client-dynamodb'
import {
  Host,
  Instance,
  NetworkInterface,
  ReservedInstances,
  SpotInstanceRequest,
  Subnet,
  Volume,
} from '@aws-sdk/client-ec2'
import { FileSystemDescription } from '@aws-sdk/client-efs'
import { LoadBalancer } from '@aws-sdk/client-elastic-load-balancing-v2'
import { BrokerSummary, Configuration } from '@aws-sdk/client-mq'
import { DBCluster, DBInstance, DBSnapshot } from '@aws-sdk/client-rds'
import * as AwsArnUtils from '@aws-sdk/util-arn-parser'
import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { AwsRegions } from '@common/constants/region.constant'
import { AwsUtils } from '../../../utils'
import { ResourceTypeEnum } from '../../enums/resource-types.enum'
import { TaggingDataInterface } from '../../interfaces/tagging-data.interface'

export default function TaggingDataTransform(
  resourceType: ResourceTypeEnum,
  resources: any[],
): TaggingDataInterface[] {
  const results: TaggingDataInterface[] = []
  for (const r of resources) {
    results.push(transformDataByResourceType(resourceType, r))
  }
  return results.filter((i) => !!i)
}

const transformDataByResourceType = (
  resourceType: ResourceTypeEnum,
  data: any,
) => {
  switch (resourceType) {
    case ResourceTypeEnum.CE_INSTANCE:
      return ceInstanceTransform(data as Instance)
    case ResourceTypeEnum.CE_VOLUME:
      return ceVolumeTransform(data as Volume)
    case ResourceTypeEnum.CE_NETWORK:
      return ceVPCTransform(data)
    case ResourceTypeEnum.CE_ELASTIC_IP:
      return ceElasticIpTransform(data)
    case ResourceTypeEnum.CE_HOST:
      return ceHostTransform(data as Host)
    case ResourceTypeEnum.CE_IMAGE:
      return ceImageTransform(data)
    case ResourceTypeEnum.CE_NETWORK_INTERFACE:
      return ceNetworkInterfaceTransform(data as NetworkInterface)
    case ResourceTypeEnum.CE_RESERVED_INSTANCE:
      return ceReservedInstanceTransform(data as ReservedInstances)
    case ResourceTypeEnum.CE_SECURITY_GROUP:
      return ceSecurityGroupTransform(data)
    case ResourceTypeEnum.CE_SNAPSHOT:
      return ceSnapshotTransform(data)
    case ResourceTypeEnum.CE_SPOT_INSTANCE:
      return ceSpotInstanceTransform(data as SpotInstanceRequest)
    case ResourceTypeEnum.CE_SUBNET:
      return ceSubnetTransform(data as Subnet)
    case ResourceTypeEnum.CE_LOAD_BALANCER:
      return ceLoadBalancerTransform(data as LoadBalancer)
    case ResourceTypeEnum.DB_RDS_SUBNET_GROUP:
      return rdsDBSubnetGroupTransform(data)
    case ResourceTypeEnum.DB_RDS_EVENT_SUBSCRIPTION:
      return rdsEventSubscriptionTransform(data)
    case ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP:
      return ceLBTargetGroupTransform(data)
    case ResourceTypeEnum.DB_RDS_INSTANCE:
      return rdsDBInstanceTransform(data as DBInstance)
    case ResourceTypeEnum.DB_RDS:
      return rdsDBClusterTransform(data as DBCluster)
    case ResourceTypeEnum.DB_RDS_SNAPSHOT:
      return rdsDBSnapshotTransform(data as DBSnapshot)
    case ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE:
      return rdsDBReservedInstanceTransform(data)
    case ResourceTypeEnum.DB_RDS_CLUSTER_PARAM_GROUP:
      return rdsDBClusterParamGroupTransform(data)
    case ResourceTypeEnum.DB_RDS_PARAM_GROUP:
      return rdsDBParamGroupTransform(data)
    case ResourceTypeEnum.DB_RDS_CLUSTER_SNAPSHOT:
      return rdsDBClusterSnapshotTransform(data)
    case ResourceTypeEnum.DB_RDS_SECURITY_GROUP:
      return rdsDBSecurityGroupTransform(data)
    case ResourceTypeEnum.DB_RDS_OPTION_GROUP:
      return rdsDBOptionGroupTransform(data)
    case ResourceTypeEnum.DB_DYNAMODB_TABLE:
      return DbDynamoDBTableTransform(data as TableDescription)
    case ResourceTypeEnum.STORAGE_FILE:
      return StorageElasticFileSystemTransform(data as FileSystemDescription)
    case ResourceTypeEnum.NETWORK_HEALTH_CHECK:
      return NetworkHealthCheckTransform(data)
    case ResourceTypeEnum.NETWORK_HOSTED_ZONE:
      return NetworkHostedZoneTransform(data)
    case ResourceTypeEnum.NETWORK_RESOLVER_RULE:
      return NetworkResolverRuleTransform(data)
    case ResourceTypeEnum.NETWORK_RESOLVER_ENDPOINT:
      return NetworkResolverEndpointTransform(data)
    case ResourceTypeEnum.STORAGE_GLACIER_VAULT:
      return StorageGlacierVaultTransform(data)
    case ResourceTypeEnum.MQ_BROKER:
      return PlatformMQBrokerTransform(data)
    case ResourceTypeEnum.MQ_CONFIGURATION:
      return PlatformMQConfigurationTransform(data)
    case ResourceTypeEnum.STORAGE_OBJECT:
      return StorageS3BucketTransform(data)

    // TODO: add new for cluster AWS
    case ResourceTypeEnum.CONTAINER_K8S_CLUSTER:
      return EKSClusterTransform(data)

    case ResourceTypeEnum.DB_ELASTICACHE:
    case ResourceTypeEnum.DB_ELASTICACHE_SNAPSHOT:
      return ElasticCacheTransform(data)

    case ResourceTypeEnum.ELASTIC_BEANSTALK_VERSION:
      return ElasticBeanstalkTransform(data)

    case ResourceTypeEnum.ELASTIC_BEANSTALK_ENV:
      return ElasticBeanstalkEnvTransform(data)

    // Mediapackage
    case ResourceTypeEnum.MEDIAPACKAGE_CHANNEL:
      return ElementalMediapackageChannelTransform(data)

    case ResourceTypeEnum.MEDIAPACKAGE_ORIGIN_ENDPOINT:
      return ElementalMediapackageOriginEndpointTransform(data)

    case ResourceTypeEnum.MEDIAPACKAGE_ASSET:
      return MediapackageAssetTransform(data)

    case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIAPACKAGE_PACKAGING_GROUP:
      return ElementalMediapackagePackingGroupTransform(data)

    case ResourceTypeEnum.MEDIAPACKAGE_PACKAGING_CONFIGURATION:
      return ElementalMediapackagePackingConfigurationTransform(data)

    // MediaConnect
    case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIACONNECT_FLOW:
      return ElementalMediaConnectFlowTransform(data)

    // MediaStore
    case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIASTORE_CONTAINER:
      return ElementalMediaStoreContainerTransform(data)

    // MediaTailor
    case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIATAILOR_PLAYBACK_CONFIGURATION:
      return ElementalMediaTailorPlaybackConfigurationTransform(data)

    // MediaLive
    case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_CHANNEL:
      return ElementalMediaLiveChannelTransform(data)
    case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT:
      return ElementalMediaLiveInputTransform(data)
    case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP:
      return ElementalMediaLiveInputSecurityGroupTransform(data)

    // CloudFront
    case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION:
      return CloudFrontDistributionTransform(data)
    case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_STREAMING_DISTRIBUTION:
      return CloudFrontStreamingDistributionTransform(data)

    // KMS
    case ResourceTypeEnum.AWS_KMS_KEY:
      return PlatformKmsKeyTransform(data)
    case ResourceTypeEnum.AWS_KMS_ALIAS:
      return PlatformKmsAliasTransform(data)

    // ECS
    case ResourceTypeEnum.AWS_ECS_CLUSTER:
      return PlatformEcsClusterTransform(data)
    case ResourceTypeEnum.AWS_ECS_SERVICE:
      return PlatformEcsServiceTransform(data)
    case ResourceTypeEnum.AWS_ECS_TASK:
      return PlatformEcsTaskTransform(data)
    case ResourceTypeEnum.AWS_ECS_TASK_DEFINITION:
      return PlatformEcsTaskDefinitionTransform(data)
    case ResourceTypeEnum.AWS_ECS_CONTAINER_INSTANCE:
      return PlatformEcsContainerInstanceTransform(data)

    // Api gateway
    case ResourceTypeEnum.AWS_API_GATEWAY_API_KEY:
      return ApiGatewayApiKeyTransform(data)
    case ResourceTypeEnum.AWS_API_GATEWAY_DOMAIN_NAME:
      return ApiGatewayDomainNameTransform(data)
    case ResourceTypeEnum.AWS_API_GATEWAY_REST_API:
      return ApiGatewayRestApiTransform(data)
    case ResourceTypeEnum.AWS_API_GATEWAY_STAGE:
      return ApiGatewayStageTransform(data)
    case ResourceTypeEnum.AWS_API_GATEWAY_USAGE_PLAN:
      return ApiGatewayUsagePlanTransform(data)

    // AWS SNS Topic
    case ResourceTypeEnum.AWS_SNS_TOPIC:
      return AwsSNSTopicTransform(data)

    // AWS SQS Queue
    case ResourceTypeEnum.AWS_SQS_QUEUE:
      return AwsSQSQueueTransform(data)

    // AWS Lambda
    case ResourceTypeEnum.AWS_LAMBDA_FUNCTION:
      return AwsLambdaFunctionTransform(data)

    // AWS SES
    case ResourceTypeEnum.AWS_SES_IDENTITY:
      return AwsSESIdentityTransform(data)
    case ResourceTypeEnum.AWS_SES_CONFIGURATION_SET:
      return AwsSESConfigurationSetTransform(data)
    case ResourceTypeEnum.AWS_SES_CONTACT_LIST:
      return AwsSESContactListTransform(data)
    case ResourceTypeEnum.AWS_SES_DEDICATED_IP_POOL:
      return AwsSESDedicatedIpPoolTransform(data)

    case ResourceTypeEnum.AWS_COGNITO_USER_POOL:
    case ResourceTypeEnum.AWS_FSX_FILE_SYSTEM:
    case ResourceTypeEnum.AWS_COGNITO_IDENTITY_POOL:
    case ResourceTypeEnum.AWS_WORKSPACES_WORKSPACE:
    case ResourceTypeEnum.AWS_AMPLIFY_APP:
    case ResourceTypeEnum.AWS_AMPLIFY_DOMAIN:
    case ResourceTypeEnum.AWS_AMPLIFY_BRANCH:
    case ResourceTypeEnum.AWS_CLOUDWATCH_EVENT_RULE:
    case ResourceTypeEnum.AWS_CLOUDWATCH_ALARM:
    case ResourceTypeEnum.AWS_LIGHTSAIL_CONTAINER:
    case ResourceTypeEnum.AWS_LIGHTSAIL_INSTANCES:
    case ResourceTypeEnum.AWS_LIGHTSAIL_DATABASES:
    case ResourceTypeEnum.AWS_LIGHTSAIL_DISKS:
    case ResourceTypeEnum.AWS_LIGHTSAIL_LOAD_BALANCER:
    case ResourceTypeEnum.AWS_LIGHTSAIL_BUCKETS:
    case ResourceTypeEnum.AWS_LIGHTSAIL_DISTRIBUTIONS:
    case ResourceTypeEnum.AWS_IAM_VIRTUAL_MFA_DEVICE:
    case ResourceTypeEnum.AWS_IAM_INSTANCE_PROFILE:
    case ResourceTypeEnum.AWS_IAM_ROLE:
    case ResourceTypeEnum.AWS_IAM_SERVER_CERTIFICATE:
    case ResourceTypeEnum.AWS_IAM_POLICY:
    case ResourceTypeEnum.AWS_IAM_SAML_PROVIDER:
    case ResourceTypeEnum.AWS_IAM_OPEN_ID_CONNECT_PROVIDER:
    case ResourceTypeEnum.AWS_TEXTRACT_ADAPTER:
    case ResourceTypeEnum.AWS_TEXTRACT_ADAPTER_VERSION:
    case ResourceTypeEnum.AWS_DRS_SOURCE_SERVER:
    case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_ICD10CM_INFERENCE_JOB:
    case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_PHI_DETECTION_JOB:
    case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_RXNORM_INFERENCE_JOB:
    case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_SNOMEDCT_INFERENCE_JOB:
    case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_ENTITIES_DETECTION_V2_JOB:
    case ResourceTypeEnum.AWS_CONFIG:
    case ResourceTypeEnum.AWS_WAF_V2_IPSET:
    case ResourceTypeEnum.AWS_WAF_V2_WEB_ACL:
    case ResourceTypeEnum.AWS_WAF_V2_RULE_GROUP:
    case ResourceTypeEnum.AWS_WAF_V2_REGEX_PATTERN_SET:
    case ResourceTypeEnum.AWS_OPENSEARCH_DOMAIN:
    case ResourceTypeEnum.AWS_OPENSEARCH_PACKAGE:
    case ResourceTypeEnum.AWS_OPENSEARCH_VPC_ENDPOINT:
    case ResourceTypeEnum.AWS_OPENSEARCH_RESVERVED_INSTANCE:
    case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_COLLECTION:
    case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_SAML_AUTH:
    case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_ACCESS_POLICY:
    case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_ENCRYPTION_POLICY:
    case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_NETWORK_POLICY:
    case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_LIFECYCLE_POLICY:
    case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_VPC_ENDPOINT:
    case ResourceTypeEnum.AWS_GLUE_CONNECTION:
    case ResourceTypeEnum.AWS_GLUE_DATABASE:
    case ResourceTypeEnum.AWS_GLUE_TABLE:
    case ResourceTypeEnum.AWS_GLUE_SCHEMA_REGISTRY:
    case ResourceTypeEnum.AWS_GLUE_SCHEMA:
    case ResourceTypeEnum.AWS_GLUE_CRAWLER:
    case ResourceTypeEnum.AWS_GLUE_JOB:
    case ResourceTypeEnum.AWS_GLUE_TRIGGER:
    case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER:
    case ResourceTypeEnum.AWS_DMS_CERTIFICATE:
    case ResourceTypeEnum.AWS_DMS_ENDPOINT:
    case ResourceTypeEnum.AWS_DMS_EVENT_SUBSCRIPTION:
    case ResourceTypeEnum.AWS_DMS_REPLICATION_INSTANCE:
    case ResourceTypeEnum.AWS_DMS_REPLICATION_SUBNET_GROUP:
    case ResourceTypeEnum.AWS_DMS_REPLICATION_TASK:
    case ResourceTypeEnum.AWS_EMR:
      return AwsTransform(data)

    case ResourceTypeEnum.AWS_CLOUDWATCH_LOG_GROUP:
      return AwsCloudWatchLogGroupTransform(data)
    case ResourceTypeEnum.AWS_DOCUMENT_DB_INSTANCE:
      return DocumentDbInstanceTransform(data)
    case ResourceTypeEnum.AWS_DOCUMENT_DB_CLUSTER:
      return DocumentDbClusterTransform(data)
    case ResourceTypeEnum.AWS_SERECT_MANAGER:
      return SecretManagerTransform(data)
    case ResourceTypeEnum.AWS_CLOUDTRAIL: {
      return AwsCloudTrailTransform(data)
    }

    case ResourceTypeEnum.AWS_ORGANIZATIONS_ACCOUNT:
    case ResourceTypeEnum.AWS_ORGANIZATIONS_ROOT:
    case ResourceTypeEnum.AWS_ORGANIZATIONS_POLICY:
    case ResourceTypeEnum.AWS_ORGANIZATIONS_UNIT: {
      return AwsOrganizationTransform(data)
    }

    case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_PARAMETER_GROUP:
    case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SECURITY_GROUP:
    case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SUBNET_GROUP:
    case ResourceTypeEnum.AWS_REDSHIFT_HSM_CLIENT_CERTIFICATE: {
      return AwsRedshiftTransform(data)
    }

    default:
      return null
  }
}

const ceInstanceTransform = (data: Instance): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.Placement?.AvailabilityZone)
  const cloudId = data?.InstanceId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceVolumeTransform = (data: Volume): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZone)
  const cloudId = data?.VolumeId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceVPCTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.VpcId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceElasticIpTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.AllocationId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceHostTransform = (data: Host): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZone)
  const cloudId = data?.HostId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceImageTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.ImageId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceNetworkInterfaceTransform = (
  data: NetworkInterface,
): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZone)
  const cloudId = data?.NetworkInterfaceId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceReservedInstanceTransform = (
  data: ReservedInstances,
): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZone)
  const cloudId = data?.ReservedInstancesId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceSecurityGroupTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.GroupId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceSnapshotTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.SnapshotId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceSpotInstanceTransform = (
  data: SpotInstanceRequest,
): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.LaunchedAvailabilityZone)
  const cloudId = data?.SpotInstanceRequestId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceSubnetTransform = (data: Subnet): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZone)
  const cloudId = data?.SubnetId
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const ceLoadBalancerTransform = (data: LoadBalancer): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZones[0]?.ZoneName)
  const resource = ArnUtils.parse(data?.LoadBalancerArn)?.resource
  const arrResource = resource?.split('/')
  if (arrResource?.length) arrResource.shift()
  const cloudId = arrResource?.join('/') || data?.LoadBalancerName
  const resourceArn = data?.LoadBalancerArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBSubnetGroupTransform = (data): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.DBSubnetGroupName
  const resourceArn = data?.DBSubnetGroupArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsEventSubscriptionTransform = (data): TaggingDataInterface => {
  const region = AwsArnUtils.parse(data?.EventSubscriptionArn)?.region
  const cloudId = data?.CustSubscriptionId
  const resourceArn = data?.EventSubscriptionArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const ceLBTargetGroupTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.TargetGroupName
  const resourceArn = data?.TargetGroupArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBInstanceTransform = (data: DBInstance): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZone)
  const cloudId = data?.DBInstanceIdentifier
  const resourceArn = data?.DBInstanceArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBClusterTransform = (data: DBCluster): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZones[0])
  const cloudId = data?.DBClusterIdentifier
  const resourceArn = data?.DBClusterArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBSnapshotTransform = (data: DBSnapshot): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZone)
  const cloudId = data?.DBSnapshotIdentifier
  const resourceArn = data?.DBSnapshotArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBReservedInstanceTransform = (data: any): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.ReservedDBInstanceArn)
  const cloudId = data?.ReservedDBInstanceArn
  const resourceArn = data?.ReservedDBInstanceArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBClusterParamGroupTransform = (data: any): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.DBClusterParameterGroupArn)
  const cloudId = data?.DBClusterParameterGroupArn
  const resourceArn = data?.DBClusterParameterGroupArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBParamGroupTransform = (data: any): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.DBParameterGroupArn)
  const cloudId = data?.DBParameterGroupArn
  const resourceArn = data?.DBParameterGroupArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBClusterSnapshotTransform = (data: any): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.DBClusterSnapshotArn)
  const cloudId = data?.DBClusterSnapshotIdentifier
  const resourceArn = data?.DBClusterSnapshotArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBSecurityGroupTransform = (data: any): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.DBSecurityGroupArn)
  const cloudId = data?.DBSecurityGroupArn
  const resourceArn = data?.DBSecurityGroupArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const rdsDBOptionGroupTransform = (data: any): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.OptionGroupArn)
  const cloudId = data?.OptionGroupArn
  const resourceArn = data?.OptionGroupArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const DbDynamoDBTableTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.TableId
  const resourceArn = data?.TableArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const StorageElasticFileSystemTransform = (
  data: FileSystemDescription,
): TaggingDataInterface => {
  const region = AwsUtils.getRegionFromAZ(data?.AvailabilityZoneName)
  const cloudId = data?.FileSystemId
  const resourceArn = data?.FileSystemArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

const NetworkHealthCheckTransform = (data: any): TaggingDataInterface => {
  // Default region
  const region = AwsRegions[0]
  const cloudId = data?.Id
  return (
    (cloudId && {
      region,
      cloudId,
    }) ||
    null
  )
}

const NetworkHostedZoneTransform = (data: any): TaggingDataInterface => {
  // Default region
  const region = AwsRegions[0]
  const cloudId = data?.Id?.replace('/hostedzone/', '')
  return (
    (cloudId && {
      region,
      cloudId,
    }) ||
    null
  )
}

const NetworkResolverRuleTransform = (data: any): TaggingDataInterface => {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Id
  const resourceArn = data?.Arn
  return (
    (cloudId && {
      region,
      cloudId,
      resourceArn,
    }) ||
    null
  )
}

const NetworkResolverEndpointTransform = (data: any): TaggingDataInterface => {
  // Default region
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Id
  const resourceArn = data?.Arn
  return (
    (cloudId && {
      region,
      cloudId,
      resourceArn,
    }) ||
    null
  )
}

const StorageGlacierVaultTransform = (data: any): TaggingDataInterface => {
  const region = data?.regionId
  const cloudId = data?.VaultName
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
      }) ||
    null
  )
}

const StorageS3BucketTransform = (data: any): TaggingDataInterface => {
  // Default region
  const region = AwsRegions[0]
  const cloudId = data?.Name
  return (
    (cloudId && {
      region,
      cloudId,
    }) ||
    null
  )
}

const PlatformMQBrokerTransform = (
  data: BrokerSummary,
): TaggingDataInterface => {
  const region = AwsArnUtils.parse(data?.BrokerArn)?.region
  const cloudId = data?.BrokerId
  const resourceArn = data?.BrokerArn
  return (
    (cloudId && {
      region,
      cloudId,
      resourceArn,
    }) ||
    null
  )
}

const PlatformMQConfigurationTransform = (
  data: Configuration,
): TaggingDataInterface => {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Id
  const resourceArn = data?.Arn
  return (
    (cloudId && {
      region,
      cloudId,
      resourceArn,
    }) ||
    null
  )
}

function EKSClusterTransform(data: any): TaggingDataInterface {
  const region = data?.regionId
  const cloudId = data?.arn
  const resourceArn = data?.arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElasticCacheTransform(data: any): TaggingDataInterface {
  const region = data?.regionId
  const cloudId = data?.CacheClusterId
  const resourceArn = data?.ARN
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElasticBeanstalkTransform(data: any): TaggingDataInterface {
  const region = data?.regionId
  const cloudId = data?.ApplicationVersionArn
  const resourceArn = data?.ApplicationVersionArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElasticBeanstalkEnvTransform(data: any): TaggingDataInterface {
  const region = data?.regionId
  const cloudId = data?.EnvironmentId
  const resourceArn = data?.EnvironmentArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function MediapackageAssetTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Id
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediapackagePackingGroupTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Arn
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediapackagePackingConfigurationTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Id
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediapackageChannelTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Id
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediapackageOriginEndpointTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Id
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediaConnectFlowTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.FlowArn)?.region
  const cloudId = data?.FlowArn
  const resourceArn = data?.FlowArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediaStoreContainerTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.ARN)?.region
  const cloudId = data?.ARN
  const resourceArn = data?.ARN
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediaTailorPlaybackConfigurationTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.PlaybackConfigurationArn)?.region
  const cloudId = data?.PlaybackConfigurationArn
  const resourceArn = data?.PlaybackConfigurationArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediaLiveChannelTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Arn
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediaLiveInputTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Arn
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ElementalMediaLiveInputSecurityGroupTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Arn
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function CloudFrontDistributionTransform(data: any): TaggingDataInterface {
  const region = AwsRegions[0]
  const cloudId = data?.ARN
  const resourceArn = data?.ARN
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function CloudFrontStreamingDistributionTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsRegions[0]
  const cloudId = data?.ARN
  const resourceArn = data?.ARN
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function PlatformKmsKeyTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.AliasArn)?.region
  const cloudId = data?.AliasArn
  const resourceArn = data?.AliasArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function PlatformKmsAliasTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.Arn)?.region
  const cloudId = data?.Arn
  const resourceArn = data?.Arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function PlatformEcsClusterTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.clusterArn)?.region
  const cloudId = data?.clusterArn
  const resourceArn = data?.clusterArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function PlatformEcsServiceTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.serviceArn)?.region
  const cloudId = data?.serviceArn
  const resourceArn = data?.serviceArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function PlatformEcsTaskTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.taskArn)?.region
  const cloudId = data?.taskArn
  const resourceArn = data?.taskArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function PlatformEcsTaskDefinitionTransform(data: any): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.taskDefinitionArn)?.region
  const cloudId = data?.taskDefinitionArn
  const resourceArn = data?.taskDefinitionArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function PlatformEcsContainerInstanceTransform(
  data: any,
): TaggingDataInterface {
  const region = AwsArnUtils.parse(data?.containerInstanceArn)?.region
  const cloudId = data?.containerInstanceArn
  const resourceArn = data?.containerInstanceArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ApiGatewayApiKeyTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.id
  const resourceArn = AwsUtils.getARN(
    ResourceTypeEnum.AWS_API_GATEWAY_API_KEY,
    region,
    cloudId,
  )
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ApiGatewayDomainNameTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.domainName
  const resourceArn = AwsUtils.getARN(
    ResourceTypeEnum.AWS_API_GATEWAY_DOMAIN_NAME,
    region,
    cloudId,
  )
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ApiGatewayRestApiTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.id
  const resourceArn = AwsUtils.getARN(
    ResourceTypeEnum.AWS_API_GATEWAY_REST_API,
    region,
    cloudId,
  )
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ApiGatewayStageTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.deploymentId
  const resourceArn = AwsUtils.getARN(
    ResourceTypeEnum.AWS_API_GATEWAY_STAGE,
    region,
    cloudId,
  )
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function ApiGatewayUsagePlanTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.id
  const resourceArn = AwsUtils.getARN(
    ResourceTypeEnum.AWS_API_GATEWAY_USAGE_PLAN,
    region,
    cloudId,
  )
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsSNSTopicTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.TopicArn
  const resourceArn = data?.TopicArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsSQSQueueTransform(data: any): TaggingDataInterface {
  /*
  Example data:
{
  QueueArn: 'arn:aws:sqs:ap-southeast-1:507480834015:cloudverse-dev-cluster',
  ApproximateNumberOfMessages: '0',
  ApproximateNumberOfMessagesNotVisible: '0',
  ApproximateNumberOfMessagesDelayed: '0',
  CreatedTimestamp: '1675826777',
  LastModifiedTimestamp: '1675826853',
  VisibilityTimeout: '30',
  MaximumMessageSize: '262144',
  MessageRetentionPeriod: '300',
  DelaySeconds: '0',
  Policy: '{"Version":"2008-10-17","Id":"EC2InterruptionPolicy","Statement":[{"Effect":"Allow","Principal":{"Service":["events.amazonaws.com","sqs.amazonaws.com"]},"Action":"sqs:SendMessage","Resource":"arn:aws:sqs:ap-southeast-1:507480834015:cloudverse-dev-cluster"}]}',
  ReceiveMessageWaitTimeSeconds: '0',
  SqsManagedSseEnabled: 'true',
  Tags: {
    AppManagerCFNStackKey: 'arn:aws:cloudformation:ap-southeast-1:...'
  }
}
   */

  const region = data?.region
  const cloudId = data?.QueueArn
  const resourceArn = data?.QueueUrl // use QueueUrl instead of QueueArn because QueueUrl for tagging is required
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function DocumentDbInstanceTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.DBInstanceArn
  const resourceArn = data?.DBInstanceArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function DocumentDbClusterTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.DBClusterArn
  const resourceArn = data?.DBClusterArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function SecretManagerTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.ARN
  const resourceArn = data?.ARN
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsLambdaFunctionTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.FunctionArn
  const resourceArn = data?.FunctionArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsSESIdentityTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.IdentityArn
  const resourceArn = data?.IdentityArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsSESConfigurationSetTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.arn
  const resourceArn = data?.arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsSESContactListTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.arn
  const resourceArn = data?.arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsSESDedicatedIpPoolTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.arn
  const resourceArn = data?.arn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.arn
  const resourceArn = data?.arn

  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsCloudTrailTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.TrailARN
  const resourceArn = data?.TrailARN
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsCloudWatchLogGroupTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.logGroupArn
  const resourceArn = data?.logGroupArn
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsOrganizationTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.Arn
  const resourceArn = data?.Id
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}

function AwsRedshiftTransform(data: any): TaggingDataInterface {
  const region = data?.region
  const cloudId = data?.arn
  const resourceArn = data?.ResourceName
  return (
    (region &&
      cloudId && {
        region,
        cloudId,
        resourceArn,
      }) ||
    null
  )
}
