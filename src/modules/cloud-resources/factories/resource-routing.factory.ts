import { ElementalMediapackageOriginEndpointService } from '../platform/elemental-mediapackage-origin-endpoint/elemental-mediapackage-origin-endpoint.service'
import { ElementalMediapackageAssetService } from '../platform/elemental-mediapackage-asset/elemental-mediapackage-asset.service'
import { ElementalMediapackageChannelService } from '../platform/elemental-mediapackage-channel/elemental-mediapackage-channel.service'
import { MqBrokerService } from '../platform/mq-broker/mq-broker.service'
import { ResolverRuleService } from '../network/resolver-rule/resolver-rule.service'
import { SqlManageInstanceService } from '../db/sql-manage-instance/sql-manage-instance.service'
import { SqlVirtualMachineService } from '../db/sql-virtual-machine/sql-virtual-machine.service'
import { SqlService } from '../db/sql/sql.service'
import { CosmosDbService } from '../db/cosmos-db/cosmos-db.service'
import { DataShareService } from '../storage/data-share/data-share.service'
import { TableStorageService } from '../storage/table-storage/table-storage.service'
import { BlobStorageService } from '../storage/blob-storage/blob-storage.service'
import { PostgreSQLService } from '../db/postgresql/postgresql.service'
import { MysqlService } from '../db/mysql/mysql.service'
import { MariadbService } from '../db/mariadb/mariadb.service'
import { S3GlacierVaultService } from '../storage/s3-glacier-vault/s3-glacier-vault.service'
import { DomainService } from '../network/domain/domain.service'
import { HealthCheckService } from '../network/health-check/health-check.service'
import { HostedZoneService } from '../network/hosted-zone/hosted-zone.service'
import { RdsDbSubnetGroupService } from '../db/rds-db-subnet-group/rds-db-subnet-group.service'
import { RdsInstanceService } from '../db/rds-instance/rds-instance.service'
import { LoadBalancersService } from '../ce/load-balancers/load-balancers.service'
import { ApplicationService } from '../ce/application/application.service'
import { Injectable, Logger } from '@nestjs/common'
import { ElasticIpsService } from '../ce/elastic-ips/elastic-ips.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { InstancesService } from '../ce/instances/instances.service'
import { HostsService } from '../ce/hosts/hosts.service'
import { ImagesService } from '../ce/images/images.service'
import { VolumesService } from '../ce/volumes/volumes.service'
import { SubnetsService } from '../ce/subnets/subnets.service'
import { NetworksService } from '../ce/networks/networks.service'
import { SnapshotsService } from '../ce/snapshots/snapshots.service'
import { FirewallsService } from '../ce/firewalls/firewalls.service'
import { SpotInstanceService } from '../ce/spot-instance/spot-instance.service'
import { SecurityGroupsService } from '../ce/security-groups/security-groups.service'
import { NetworkInterfaceService } from '../ce/network-interface/network-interface.service'
import { ReservedInstancesService } from '../ce/reserved-instances/reserved-instances.service'
import { GlobalAddressService } from '../ce/global-address/global-address.service'
import { ISyncFactory } from '../../base/sync-factory.interface'
import { LoadBalancersApplicationService } from '../ce/load-balancers-application/load-balancers-application.service'
import { RdsService } from '../db/rds/rds.service'
import { RdsSnapshotService } from './../db/rds-snapshot/rds-snapshot.service'
import { RdsEventSubscriptionService } from '../db/rds-event-subscription/rds-event-subscription.service'
import { ObjectStorageService } from '../storage/object/object-storage.service'
import { FileStorageService } from '../storage/file/file-storage.service'
import { LoadBalancerElasticIpsService } from '../ce/load-balancers-elastic-ips/load-balancers-elastic-ips.service'
import { MongoService } from '../db/mongo/mongo.service'
import { LoadBalancersNetworkService } from '../ce/load-balancers-network/load-balancers-network.service'
import { WafService } from '../network/web-application-firewall/web-application-firewall.service'
import { DdsService } from '../db/dds/dds.service'
import { DnsPublicService } from '../network/dns-public/dns-public.service'
import { DnsPrivateService } from '../network/dns-private/dns-private.service'
import { DynamodbService } from '../db/dynamodb/dynamodb.service'
import { GaussdbService } from '../db/gaussdb/gaussdb.service'
import { InfluxService } from '../db/influx/influx.service'
import { CassandraService } from '../db/cassandra/cassandra.service'
import { RedisService } from '../db/redis/redis.service'
import { DatasetService } from '../big-query/dataset/dataset.service'
import { BigQueryTableService } from '../big-query/table/table.service'
import { ObjectBucketService } from '../storage/object-bucket/object-bucket.service'
import { UgoMigrationService } from '../db/ugo-migration-project/db-ugo-migration-project.service'
import { UgoEvaluationProjectService } from '../db/ugo-evaluation-project/ugo-evaluation-project.service'
import { SQLDatabaseService } from '../db/sql-database/sql-database.service'
import { SQLUserService } from '../db/sql-user/sql-user.service'
import { PubSubService } from '../pubsub/pubsub.service'
import { BackendService } from '../ce/backend/backend.service'
import { RdsClusterParamGroupService } from '../db/rds-cluster-param-group/rds-cluster-param-group.service'
import { RdsParamGroupService } from '../db/rds-param-group/rds-param-group.service'
import { LoadBalancersTargetGroupService } from '../ce/load-balancers-target-group/load-balancers-target-group.service'
import { ElastiCacheService } from '../db/elastic-cache/elastic-cache.service'
import { RdsClusterSnapshotService } from '../db/rds-cluster-snapshot/rds-cluster-snapshot.service'
import { RdsSecurityGroupService } from '../db/rds-security-group/rds-security-group.service'
import { MqConfigurationService } from '../platform/mq-configuration/mq-configuration.service'
import { ResolverEndpointService } from '../network/resolver-endpoint/resolver-endpoint.service'
import { ElastiCacheSnapshotService } from '../db/elastic-cache-snapshot/elastic-cache-snapshot.service'
import { DatabaseClusterService } from '../platform/database-cluster/database-cluster.service'
import { RdsDbOptionGroupService } from '../db/rds-db-option-group/rds-db-option-group.service'
import { RdsDbReservedInstanceService } from '../db/rds-db-reserved-instance/rds-db-reserved-instance.service'
import { ElastiBeanstalkService } from '../platform/elastic-beanstalk-application/elastic-beanstalk.service'
import { ElastiBeanstalkVersionService } from '../platform/elastic-beanstalk-versions/elastic-beanstalk-version.service'
import { ElastiBeanstalkEnvService } from '../platform/elastic-beanstalk-environment/elastic-beanstalk-env.service'
import { DatabaseService } from '../platform/database/database.service'
import { ElastiBeanstalkConfigTemplateService } from '../platform/elastic-beanstalk-config-template/elastic-beanstalk-config-template.service'
import { DatabaseConnectionPoolService } from '../platform/database-connection-pool/database-connection-pool.service'
import { K8sClusterService } from '../container/k8s-cluster/k8s-cluster.service'
import { CloudFrontDistributionService } from '../cdn/cloudfront/cloudfront-distribution/cloudfront-distribution.service'
import { CloudFrontStreamingDistributionService } from '../cdn/cloudfront/cloudfront-streaming-distribution/cloudfront-streaming-distribution.service'
import { ElementalMediaLiveChannelService } from '../platform/elemental-medialive-channel/elemental-medialive-channel.service'
import { ElementalMediaLiveInputService } from '../platform/elemental-medialive-input/elemental-medialive-input.service'
import { ElementalMediaLiveInputSecurityGroupService } from '../platform/elemental-medialive-input-security-group/elemental-medialive-input-security-group.service'
import { ElementalMediaConnectFlowService } from '../platform/elemental-mediaconnect-flow/elemental-mediaconnect-flow.service'
import { ElementalMediaStoreContainerService } from '../platform/elemental-mediastore-container/elemental-mediastore-container.service'
import { ElementalMediaTailorPlaybackConfigurationService } from '../platform/elemental-mediatailor-playback-configuration/elemental-mediatailor-playback-configuration.service'
import { MediapackagePackagingConfigurationService } from '../platform/mediapackage-packaging-configuration/mediapackage-packaging-configuration.service'
import { ElementalMediaPackagePackagingGroupService } from '../platform/elemental-mediapackage-packaging-group/elemental-mediapackage-packaging-group.service'
import { KmsAliasService } from '../platform/kms-alias/kms-alias.service'
import { KmsKeyService } from '../platform/kms-key/kms-key.service'
import { EcsClusterService } from '../platform/ecs/ecs-cluster/ecs-cluster.service'
import { EcsServiceService } from '../platform/ecs/ecs-service/ecs-service.service'
import { EcsTaskService } from '../platform/ecs/ecs-task/ecs-task.service'
import { EcsTaskDefinitionService } from '../platform/ecs/ecs-task-definition/ecs-task.service'
import { EcsContainerInstanceService } from '../platform/ecs/ecs-container-instance/ecs-container-instance.service'
import { BlobServiceStorageService } from '../storage/blob-service-storage/blob-service-storage.service'
import { EgressService } from '../traffic/egress/egress.service'
import { ApiGatewayAccountService } from '../platform/api-gateway/api-gateway-account/api-gateway-account.service'
import { ApiGatewayApiKeyService } from '../platform/api-gateway/api-gateway-api-key/api-gateway-api-key.service'
import { ApiGatewayDomainNameService } from '../platform/api-gateway/api-gateway-domain-name/api-gateway-domain-name.service'
import { ApiGatewayRestApiService } from '../platform/api-gateway/api-gateway-rest-api/api-gateway-rest-api.service'
import { ApiGatewayStageService } from '../platform/api-gateway/api-gateway-stage/api-gateway-stage.service'
import { ApiGatewayUsagePlanService } from '../platform/api-gateway/api-gateway-usage-plan/api-gateway-usage-plan.service'
import { SNSTopicService } from '../aws/sns/sns-topic.service'
import { SNSSubscriptionService } from '@modules/cloud-resources/aws/sns/sns-subscription.service'
import { SQSQueueService } from '@modules/cloud-resources/aws/sqs/sqs-queue.service'
import { LambdaFunctionService } from '@modules/cloud-resources/aws/lambda/lambda-function.service'
import { DocumentDbInstanceService } from '../aws/document-db/document-db-instance.service'
import { DocumentDbClusterService } from '../aws/document-db/document-db-cluster.service'
import { SecretManagerService } from '../aws/secret-manager/secret-manager.service'
import { LambdaLayerService } from '@modules/cloud-resources/aws/lambda/lambda-layer.service'
import { LambdaLayerVersionService } from '@modules/cloud-resources/aws/lambda/lambda-layer-version.service'
import { LambdaAliasService } from '@modules/cloud-resources/aws/lambda/lambda-alias.service'
import { LambdaEventSourceMappingService } from '@modules/cloud-resources/aws/lambda/lambda-event-source-mapping.service'
import { SESIdentityService } from '@modules/cloud-resources/aws/ses/ses-identity.service'
import { SESConfigurationSetService } from '@modules/cloud-resources/aws/ses/ses-configuration-set.service'
import { SESContactListService } from '@modules/cloud-resources/aws/ses/ses-contact-list.service'
import { SESDedicatedIpPoolService } from '@modules/cloud-resources/aws/ses/ses-dedicated-ip-pool.service'
import { CloudwatchDashboardService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-dashboard.service'
import { CloudwatchAlarmService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-alarm.service'
import { CloudwatchLogService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-log.service'
import { CloudwatchEventRuleService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-event-rule.service'
import { AmplifyAppService } from '@modules/cloud-resources/aws/amplify/amplify-app.service'
import { AmplifyDomainService } from '@modules/cloud-resources/aws/amplify/amplify-domain.service'
import { AmplifyBranchService } from '@modules/cloud-resources/aws/amplify/amplify-branch.service'
import { WorkspaceService } from '@modules/cloud-resources/aws/workspace/workspace.service'
import { CognitoIdentityService } from '@modules/cloud-resources/aws/cognito/cognito-identity.service'
import { CognitoUserPoolService } from '@modules/cloud-resources/aws/cognito/cognito-user-pool.service'
import { FSxFileSystemService } from '@modules/cloud-resources/aws/fsx/fsx-file-system.service'
import { LightsailInstanceService } from '@modules/cloud-resources/aws/lightsail/lightsail-instance.service'
import { LightsailDatabaseService } from '@modules/cloud-resources/aws/lightsail/lightsail-database.service'
import { LightsailDiskService } from '@modules/cloud-resources/aws/lightsail/lightsail-disk.service'
import { LightsailBucketService } from '@modules/cloud-resources/aws/lightsail/lightsail-bucket.service'
import { LightsailCertificateService } from '@modules/cloud-resources/aws/lightsail/lightsail-certificate.service'
import { LightsailAlarmService } from '@modules/cloud-resources/aws/lightsail/lightsail-alarm.service'
import { LightsailLoadBalancerService } from '@modules/cloud-resources/aws/lightsail/lightsail-load-balancer.service'
import { LightsailDistributionService } from '@modules/cloud-resources/aws/lightsail/lightsail-distribution.service'
import { CloudTrailService } from '@modules/cloud-resources/aws/cloudtrail/cloudtrail.service'
import { CloudFormationStackService } from '../aws/cloudformation/cloudformation-stack/cloudformation-stack.service'
import { CloudFormationStackSetService } from '../aws/cloudformation/cloudformation-stackset/cloudformation-stackset.service'
import { LightsailContainerService } from '../aws/lightsail/lightsail-container.service'
import { IAMServerCertificateService } from '@modules/cloud-resources/aws/iam/iam-server-certificate.service'
import { IAMSamlProviderServiceService } from '@modules/cloud-resources/aws/iam/iam-saml-provider.service'
import { IAMVirtualMfaDeviceService } from '@modules/cloud-resources/aws/iam/iam-virtual-mfa-device.service'
import { IAMPolicyService } from '@modules/cloud-resources/aws/iam/iam-policy.service'
import { IAMOpenIdConnectProviderService } from '@modules/cloud-resources/aws/iam/iam-open-id-connect-provider.service'
import { IAMRoleService } from '@modules/cloud-resources/aws/iam/iam-role.service'
import { IAMInstanceProfileService } from '../aws/iam/iam-instance-profile.service'
import { TextractAdapterService } from '@modules/cloud-resources/aws/textract/adapter/textract-adapter.service'
import { TextractAdapterVersionService } from '@modules/cloud-resources/aws/textract/adapter-version/textract-adapter-version.service'
import { ComprehendMedicalEntitiesDetectionV2JobService } from '../aws/comprehendmedical/entities-detection-v2-job/entities-detection-job-v2.service'
import { ComprehendMedicalICD10CMInferenceJobService } from '../aws/comprehendmedical/icd10cm-inference-job/icd10cm-inference-job.service'
import { ComprehendMedicalPHIDetectionJobService } from '../aws/comprehendmedical/phi-detection-job/phi-detection-job.service'
import { ComprehendMedicalRxNormInferenceJobService } from '../aws/comprehendmedical/rx-norm-inference-job/rx-norm-inference-job.service'
import { ComprehendMedicalSNOMEDCTInferenceJobService } from '../aws/comprehendmedical/snomedct-inference-job/snomedct-inference-job.service'
import { ConfigRuleService } from '@modules/cloud-resources/aws/config/config-rule.service'
import { OrganizationsAccountService } from '../aws/organizations/organizations-account/organizations-account.service'
import { OrganizationsPolicyService } from '../aws/organizations/organizations-policy/organizations-policy.service'
import { OrganizationsRootService } from '../aws/organizations/organizations-root/organizations-root.service'
import { OrganizationsUnitService } from '../aws/organizations/organizations-unit/organizations-unit.service'
import { WAFV2IPSetService } from '../aws/waf-v2/waf-v2-ipset/waf-v2-ipset.service'
import { WAFV2WebACLService } from '../aws/waf-v2/waf-v2-web-acl/waf-v2-web-acl.service'
import { WAFV2RuleGroupService } from '../aws/waf-v2/waf-v2-rule-group/waf-v2-rule-group.service'
import { WAFV2RegexPatternSetService } from '../aws/waf-v2/waf-v2-web-regex-patttern-set/waf-v2-web-regex-patttern-set.service'
import { OpenSearchDomainService } from '../aws/open-search/open-search-domain/open-search-domain.service'
import { OpenSearchPackageService } from '../aws/open-search/open-search-package/open-search-package.service'
import { OpenSearchVPCEndpointService } from '../aws/open-search/open-search-vpc-endpoint/open-search-vpc-endpoint.service'
import { OpenSearchReservedInstanceService } from '../aws/open-search/open-search-reserved-instances/open-search-reserved-instances.service'
import { OpenSearchServerlessCollectionService } from '../aws/open-search-serverless/os-serverless-collection/os-serverless-collection.service'
import { OpenSearchServerlessSAMLAuthService } from '../aws/open-search-serverless/os-serverless-saml-auth/os-serverless-saml-auth.service'
import { OpenSearchServerlessAccessPolicyService } from '../aws/open-search-serverless/os-serverless-access-policy/os-serverless-access-policy.service'
import { OpenSearchServerlessEncryptionPolicyService } from '../aws/open-search-serverless/os-serverless-encryption-policy/os-serverless-encryption-policy.service'
import { OpenSearchServerlessNetworkPolicyService } from '../aws/open-search-serverless/os-serverless-network-policy/os-serverless-network-policy.service'
import { OpenSearchServerlessLifecyclePolicyService } from '../aws/open-search-serverless/os-serverless-lifecycle-policy/os-serverless-lifecycle-policy.service'
import { OpenSearchServerlessVPCEndpointService } from '../aws/open-search-serverless/os-serverless-vpc-endpoint/os-serverless-vpc-endpoint.service'
import { GlueDatabaseService } from '../aws/glue/glue-database/glue-database.service'
import { GlueTableService } from '../aws/glue/glue-table/glue-table.service'
import { GlueSchemaRegistryService } from '../aws/glue/glue-schema-registry/glue-schema-registry.service'
import { GlueSchemaService } from '../aws/glue/glue-schema/glue-schema.service'
import { GlueCrawlerService } from '../aws/glue/glue-crawler/glue-crawler.service'
import { GlueJobService } from '../aws/glue/glue-job/glue-job.service'
import { GlueTriggerService } from '../aws/glue/glue-trigger/glue-trigger.service'
import { RedshiftClusterService } from '../aws/redshift/redshift-cluster/redshift-cluster.service'
import { RedshiftClusterParamaterGroupService } from '../aws/redshift/redshift-cluster-paramater-group/redshift-cluster-paramater-group.service'
import { RedshiftClusterSecurityGroupService } from '../aws/redshift/redshift-cluster-security-group/redshift-cluster-security-group.service'
import { RedshiftClusterSubnetGroupService } from '../aws/redshift/redshift-cluster-subnet-group/redshift-cluster-subnet-group.service'
import { RedshiftClusterHSMClientCertificateService } from '../aws/redshift/redshift-cluster-hsm-client-certificate/redshift-cluster-hsm-client-certificate.service'
import { DMSCertificateService } from '../aws/dms/dms-certificate/dms-cerificate.service'
import { DMSEndpointService } from '../aws/dms/dms-endpoint/dms-endpoint.service'
import { DMSEventSubscriptionService } from '../aws/dms/dms-event-subscription/dms-event-subscription.service'
import { DMSReplicationInstanceService } from '../aws/dms/dms-replication-instance/dms-replication-instance.service'
import { DMSReplicationSubnetGroupService } from '../aws/dms/dms-replication-subnet-group/dms-replication-subnet-group.service'
import { DMSReplicationTaskService } from '../aws/dms/dms-replication-task/dms-replication-task.service'
import { AwsEmrService } from '@modules/cloud-resources/aws/emr/aws-emr.service'
import { NatGatewayService } from '../ce/nat-gateway/nat-gateway.service'
@Injectable()
export class ResourceRouting implements ISyncFactory {
  constructor(
    private instanceService: InstancesService,
    private volumeService: VolumesService,
    private elasticIpService: ElasticIpsService,
    private networkService: NetworksService,
    private snapshotService: SnapshotsService,
    private firewallService: FirewallsService,
    private reservedInstancesService: ReservedInstancesService,
    private networkInterfaceService: NetworkInterfaceService,
    private natGatewayService: NatGatewayService,
    private spotInstanceService: SpotInstanceService,
    private securityGroupsService: SecurityGroupsService,
    private subnetsService: SubnetsService,
    private imagesService: ImagesService,
    private hostsService: HostsService,
    private globalAddressService: GlobalAddressService,
    private loadBalancersService: LoadBalancersService,
    private loadBalancersApplicationService: LoadBalancersApplicationService,
    private loadBalancersNetworkService: LoadBalancersNetworkService,
    private loadBalancerElasticIpService: LoadBalancerElasticIpsService,
    private rdsDbSubnetGroupService: RdsDbSubnetGroupService,
    private rdsService: RdsService,
    private mongoService: MongoService,
    private redisService: RedisService,
    private cassandraService: CassandraService,
    private influxService: InfluxService,
    private ddsService: DdsService,
    private mariadbService: MariadbService,
    private sqlService: SqlService,
    private sqlManageInstanceService: SqlManageInstanceService,
    private sqlVirtualMachineService: SqlVirtualMachineService,
    private mysqlService: MysqlService,
    private postgreSQLService: PostgreSQLService,
    private dynamoDBTableService: DynamodbService,
    private gaussdbService: GaussdbService,
    private cosmosDbService: CosmosDbService,
    private fileStorageService: FileStorageService,
    private objectStorageService: ObjectStorageService,
    private dataShareService: DataShareService,
    private blobStorageService: BlobStorageService,
    private tableStorageService: TableStorageService,
    private s3GlacierVaultService: S3GlacierVaultService,
    private wafService: WafService,
    private dnsPublicService: DnsPublicService,
    private dnsPrivateService: DnsPrivateService,
    private rdsInstanceService: RdsInstanceService,
    private rdsSnapshotService: RdsSnapshotService,
    private rdsEventSubscriptionService: RdsEventSubscriptionService,
    private hostedZoneService: HostedZoneService,
    private healthCheckService: HealthCheckService,
    private resolverRuleService: ResolverRuleService,
    private resolverEndpointService: ResolverEndpointService,
    private ugoMigrationProjectService: UgoMigrationService,
    private ugoEvaluationProjectService: UgoEvaluationProjectService,
    private domainService: DomainService,
    private datasetService: DatasetService,
    private bigQueryTableService: BigQueryTableService,
    private objectBucketService: ObjectBucketService,
    private SQLDatabaseService: SQLDatabaseService,
    private SQLUserService: SQLUserService,
    private pubSubService: PubSubService,
    private backendService: BackendService,
    private rdsClusterParamGroupService: RdsClusterParamGroupService,
    private rdsParamGroupService: RdsParamGroupService,
    private LBTargetGroup: LoadBalancersTargetGroupService,
    private mqBrokerService: MqBrokerService,
    private mqConfigurationService: MqConfigurationService,
    private databaseClusterService: DatabaseClusterService,
    private applicationService: ApplicationService,
    private elastiCacheService: ElastiCacheService,
    private rdsClusterSnapshotService: RdsClusterSnapshotService,
    private rdsSecurityGroupService: RdsSecurityGroupService,
    private elastiCacheSnapshotService: ElastiCacheSnapshotService,
    private elastiBeanstalkService: ElastiBeanstalkService,
    private rdsDbOptionGroupService: RdsDbOptionGroupService,
    private rdsDbReservedInstanceService: RdsDbReservedInstanceService,
    private elastiBeanstalkVersionService: ElastiBeanstalkVersionService,
    private elastiBeanstalkEnvService: ElastiBeanstalkEnvService,
    private databaseService: DatabaseService,
    private elastiBeanstalkConfigTemplateService: ElastiBeanstalkConfigTemplateService,
    private databaseConnectionPoolService: DatabaseConnectionPoolService,
    private K8sClusterService: K8sClusterService,
    private elementalMediapackageChannelService: ElementalMediapackageChannelService,
    private elementalMediapackageOriginEndpointService: ElementalMediapackageOriginEndpointService,
    private elementalMediapackageAssetService: ElementalMediapackageAssetService,
    private mediapackagePackagingConfigurationService: MediapackagePackagingConfigurationService,
    private cloudFrontDistributionService: CloudFrontDistributionService,
    private cloudFrontStreamingDistributionService: CloudFrontStreamingDistributionService,
    private elementalMediaLiveChannelService: ElementalMediaLiveChannelService,
    private elementalMediaLiveInputService: ElementalMediaLiveInputService,
    private elementalMediaLiveInputSecurityGroupService: ElementalMediaLiveInputSecurityGroupService,
    private elementalMediaConnectFlowService: ElementalMediaConnectFlowService,
    private elementalMediaStoreContainerService: ElementalMediaStoreContainerService,
    private elementalMediaTailorPlaybackConfigurationService: ElementalMediaTailorPlaybackConfigurationService,
    private elementalMediaPackagePackagingGroupService: ElementalMediaPackagePackagingGroupService,
    private kmsAliasService: KmsAliasService,
    private kmsKeyService: KmsKeyService,
    private ecsClusterService: EcsClusterService,
    private ecsServiceService: EcsServiceService,
    private ecsTaskService: EcsTaskService,
    private ecsTaskDefinitionService: EcsTaskDefinitionService,
    private ecsContainerInstanceService: EcsContainerInstanceService,
    private blobServiceStorageService: BlobServiceStorageService,
    private egressService: EgressService,
    private apiGatewayAccountService: ApiGatewayAccountService,
    private apiGatewayApiKeyService: ApiGatewayApiKeyService,
    private apiGatewayDomainNameService: ApiGatewayDomainNameService,
    private apiGatewayRestApiService: ApiGatewayRestApiService,
    private apiGatewayStageService: ApiGatewayStageService,
    private apiGatewayUsagePlanService: ApiGatewayUsagePlanService,
    private snsTopicService: SNSTopicService,
    private snsSubscriptionService: SNSSubscriptionService,
    private readonly sqsQueueService: SQSQueueService,
    private readonly lambdaFunctionService: LambdaFunctionService,
    private readonly lambdaLayerService: LambdaLayerService,
    private readonly lambdaLayerVersionService: LambdaLayerVersionService,
    private readonly lambdaAliasService: LambdaAliasService,
    private readonly lambdaEventSourceMappingService: LambdaEventSourceMappingService,
    private readonly sesIdentityService: SESIdentityService,
    private readonly sesConfigurationsService: SESConfigurationSetService,
    private readonly sesContactListService: SESContactListService,
    private readonly sesDedicatedIpPoolService: SESDedicatedIpPoolService,
    private readonly cloudwatchDashboardService: CloudwatchDashboardService,
    private readonly cloudwatchAlarmService: CloudwatchAlarmService,
    private readonly cloudwatchLogService: CloudwatchLogService,
    private readonly cloudwatchEventRuleService: CloudwatchEventRuleService,
    private readonly amplifyAppService: AmplifyAppService,
    private readonly workspaceService: WorkspaceService,
    private readonly cognitoIdentityService: CognitoIdentityService,
    private readonly cognitoUserPoolService: CognitoUserPoolService,
    private readonly fsxFileSystemService: FSxFileSystemService,
    private documentDbInstanceService: DocumentDbInstanceService,
    private documentDbClusterService: DocumentDbClusterService,
    private secretManagerService: SecretManagerService,
    private cloudTrailService: CloudTrailService,
    private readonly cloudFormationStackService: CloudFormationStackService,
    private readonly cloudFormationStackSetService: CloudFormationStackSetService,
    private readonly lightsailContainerService: LightsailContainerService,
    private readonly lightsailInstanceService: LightsailInstanceService,
    private readonly lightsailDatabaseService: LightsailDatabaseService,
    private readonly lightsailDiskService: LightsailDiskService,
    private readonly lightsailBucketService: LightsailBucketService,
    private readonly lightsailAlarmService: LightsailAlarmService,
    private readonly lightsailDistributionService: LightsailDistributionService,
    private readonly lightsailCertificateService: LightsailCertificateService,
    private readonly iamServerCertificateService: IAMServerCertificateService,
    private readonly iamSamlProviderServiceService: IAMSamlProviderServiceService,
    private readonly iamPolicyService: IAMPolicyService,
    private readonly iamOpenIdConnectProviderService: IAMOpenIdConnectProviderService,
    private readonly iamVirtualMfaDeviceService: IAMVirtualMfaDeviceService,
    private readonly iamRoleService: IAMRoleService,
    private readonly iamInstanceProfileService: IAMInstanceProfileService,
    private readonly lightsailLoadBalancerService: LightsailLoadBalancerService,
    private readonly textractAdapterService: TextractAdapterService,
    private readonly textractAdapterVersionService: TextractAdapterVersionService,
    private readonly comprehendMedicalEntitiesDetectionV2JobService: ComprehendMedicalEntitiesDetectionV2JobService,
    private readonly comprehendMedicalICD10CMInferenceJobService: ComprehendMedicalICD10CMInferenceJobService,
    private readonly comprehendMedicalPHIDetectionJobService: ComprehendMedicalPHIDetectionJobService,
    private readonly comprehendMedicalRxNormInferenceJobService: ComprehendMedicalRxNormInferenceJobService,
    private readonly comprehendMedicalSNOMEDCTInferenceJobService: ComprehendMedicalSNOMEDCTInferenceJobService,
    private readonly amplifyDomainService: AmplifyDomainService,
    private readonly amplifyBranchService: AmplifyBranchService,
    private readonly configRuleService: ConfigRuleService,
    private readonly organizationsAccountService: OrganizationsAccountService,
    private readonly organizationsPolicyService: OrganizationsPolicyService,
    private readonly organizationsRootService: OrganizationsRootService,
    private readonly organizationsUnitService: OrganizationsUnitService,
    private readonly wafV2IPSetService: WAFV2IPSetService,
    private readonly wafV2WebACLService: WAFV2WebACLService,
    private readonly wafV2RuleGroupService: WAFV2RuleGroupService,
    private readonly wafV2RegexPatternSetService: WAFV2RegexPatternSetService,
    private readonly openSearchDomainService: OpenSearchDomainService,
    private readonly openSearchPackageService: OpenSearchPackageService,
    private readonly openSearchVPCEndpointService: OpenSearchVPCEndpointService,
    private readonly openSearchReservedInstanceService: OpenSearchReservedInstanceService,
    private readonly openSearchServerlessCollectionService: OpenSearchServerlessCollectionService,
    private readonly openSearchServerlessSAMLAuthService: OpenSearchServerlessSAMLAuthService,
    private readonly openSearchServerlessAccessPolicyService: OpenSearchServerlessAccessPolicyService,
    private readonly openSearchServerlessEncryptionPolicyService: OpenSearchServerlessEncryptionPolicyService,
    private readonly openSearchServerlessNetworkPolicyService: OpenSearchServerlessNetworkPolicyService,
    private readonly openSearchServerlessLifecyclePolicyService: OpenSearchServerlessLifecyclePolicyService,
    private readonly openSearchServerlessVPCEndpointService: OpenSearchServerlessVPCEndpointService,
    private readonly glueDatabaseService: GlueDatabaseService,
    private readonly glueTableService: GlueTableService,
    private readonly glueSchemaRegistryService: GlueSchemaRegistryService,
    private readonly glueSchemaService: GlueSchemaService,
    private readonly glueCrawlerService: GlueCrawlerService,
    private readonly glueJobService: GlueJobService,
    private readonly glueTriggerService: GlueTriggerService,
    private readonly redshiftClusterService: RedshiftClusterService,
    private readonly redshiftClusterParamaterGroupService: RedshiftClusterParamaterGroupService,
    private readonly redshiftClusterSecurityGroupService: RedshiftClusterSecurityGroupService,
    private readonly redshiftClusterSubnetGroupService: RedshiftClusterSubnetGroupService,
    private readonly redshiftClusterHSMClientCertificateService: RedshiftClusterHSMClientCertificateService,
    private readonly dmsCertificateService: DMSCertificateService,
    private readonly dmsEndpointService: DMSEndpointService,
    private readonly dmsEventSubscriptionService: DMSEventSubscriptionService,
    private readonly dmsReplicationInstanceService: DMSReplicationInstanceService,
    private readonly dmsReplicationSubnetGroupService: DMSReplicationSubnetGroupService,
    private readonly dmsReplicationTaskService: DMSReplicationTaskService,
    private readonly awsErmService: AwsEmrService,
  ) {}

  private logger = new Logger(ResourceRouting.name)

  getCloudService(name: string): CloudResourceInterface {
    this.logger.log(`ResourceType: ${name}`)
    switch (name) {
      case ResourceTypeEnum.CE_INSTANCE:
        return this.instanceService
      case ResourceTypeEnum.CE_VOLUME:
        return this.volumeService
      case ResourceTypeEnum.CE_ELASTIC_IP:
        return this.elasticIpService
      case ResourceTypeEnum.CE_NETWORK:
        return this.networkService
      case ResourceTypeEnum.CE_SNAPSHOT:
        return this.snapshotService
      case ResourceTypeEnum.CE_FIREWALL:
        return this.firewallService
      case ResourceTypeEnum.CE_RESERVED_INSTANCE:
        return this.reservedInstancesService
      case ResourceTypeEnum.CE_NETWORK_INTERFACE:
        return this.networkInterfaceService
      case ResourceTypeEnum.CE_NAT_GATEWAY:
        return this.natGatewayService
      case ResourceTypeEnum.CE_SPOT_INSTANCE:
        return this.spotInstanceService
      case ResourceTypeEnum.CE_SECURITY_GROUP:
        return this.securityGroupsService
      case ResourceTypeEnum.CE_SUBNET:
        return this.subnetsService
      case ResourceTypeEnum.CE_IMAGE:
        return this.imagesService
      case ResourceTypeEnum.CE_HOST:
        return this.hostsService
      case ResourceTypeEnum.CE_GLOBAL_ADDRESS:
        return this.globalAddressService
      case ResourceTypeEnum.CE_LOAD_BALANCER:
        return this.loadBalancersService
      case ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION:
        return this.loadBalancersApplicationService
      case ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK:
        return this.loadBalancersNetworkService
      case ResourceTypeEnum.CE_LOAD_BALANCER_ELASTIC_IP:
        return this.loadBalancerElasticIpService
      case ResourceTypeEnum.DB_RDS_SUBNET_GROUP:
        return this.rdsDbSubnetGroupService
      case ResourceTypeEnum.DB_RDS_EVENT_SUBSCRIPTION:
        return this.rdsEventSubscriptionService
      case ResourceTypeEnum.DB_RDS_SECURITY_GROUP:
        return this.rdsSecurityGroupService
      case ResourceTypeEnum.DB_RDS:
        return this.rdsService
      case ResourceTypeEnum.DB_RDS_SNAPSHOT:
        return this.rdsSnapshotService
      case ResourceTypeEnum.DB_DYNAMODB_TABLE:
        return this.dynamoDBTableService
      case ResourceTypeEnum.DB_MONGO:
        return this.mongoService
      case ResourceTypeEnum.DB_CASSANDRA:
        return this.cassandraService
      case ResourceTypeEnum.DB_INFLUX:
        return this.influxService
      case ResourceTypeEnum.DB_REDIS:
        return this.redisService
      case ResourceTypeEnum.DB_DDS:
        return this.ddsService
      case ResourceTypeEnum.DB_GAUSSDB:
        return this.gaussdbService
      case ResourceTypeEnum.DB_MARIADB:
        return this.mariadbService
      case ResourceTypeEnum.DB_SQL:
        return this.sqlService
      case ResourceTypeEnum.DB_SQL_MANAGED_INSTANCE:
        return this.sqlManageInstanceService
      case ResourceTypeEnum.DB_SQL_VIRTUAL_MACHINE:
        return this.sqlVirtualMachineService
      case ResourceTypeEnum.DB_MYSQL:
        return this.mysqlService
      case ResourceTypeEnum.DB_POSTGRESQL:
        return this.postgreSQLService
      case ResourceTypeEnum.DB_COSMOSDB:
        return this.cosmosDbService
      case ResourceTypeEnum.STORAGE_FILE:
        return this.fileStorageService
      case ResourceTypeEnum.STORAGE_OBJECT:
        return this.objectStorageService
      case ResourceTypeEnum.STORAGE_DATA_SHARE:
        return this.dataShareService
      case ResourceTypeEnum.OBJECT_BUCKET:
        return this.objectBucketService
      case ResourceTypeEnum.STORAGE_BLOB:
        return this.blobStorageService
      case ResourceTypeEnum.STORAGE_TABLE:
        return this.tableStorageService
      case ResourceTypeEnum.STORAGE_GLACIER_VAULT:
        return this.s3GlacierVaultService
      case ResourceTypeEnum.NETWORK_WEB_APPLICATION_FIREWALL:
        return this.wafService
      case ResourceTypeEnum.NETWORK_DNS_PRIVATE:
        return this.dnsPrivateService
      case ResourceTypeEnum.NETWORK_DNS_PUBLIC:
        return this.dnsPublicService
      case ResourceTypeEnum.NETWORK_HOSTED_ZONE:
        return this.hostedZoneService
      case ResourceTypeEnum.NETWORK_HEALTH_CHECK:
        return this.healthCheckService
      case ResourceTypeEnum.NETWORK_DOMAIN:
        return this.domainService
      case ResourceTypeEnum.NETWORK_RESOLVER_RULE:
        return this.resolverRuleService
      case ResourceTypeEnum.NETWORK_RESOLVER_ENDPOINT:
        return this.resolverEndpointService
      case ResourceTypeEnum.DB_RDS_INSTANCE:
        return this.rdsInstanceService
      case ResourceTypeEnum.DB_UGO_EVALUATION_PROJECT:
        return this.ugoEvaluationProjectService
      case ResourceTypeEnum.DB_UGO_MIGRATION_PROJECT:
        return this.ugoMigrationProjectService
      case ResourceTypeEnum.BIGQUERY_DATASET:
        return this.datasetService
      case ResourceTypeEnum.BIGQUERY_TABLE:
        return this.bigQueryTableService
      case ResourceTypeEnum.DB_SQL_DATABASE:
        return this.SQLDatabaseService
      case ResourceTypeEnum.DB_SQL_USER:
        return this.SQLUserService
      case ResourceTypeEnum.PUB_SUB:
        return this.pubSubService
      case ResourceTypeEnum.CE_BACKEND:
        return this.backendService
      case ResourceTypeEnum.DB_RDS_CLUSTER_PARAM_GROUP:
        return this.rdsClusterParamGroupService
      case ResourceTypeEnum.DB_RDS_PARAM_GROUP:
        return this.rdsParamGroupService
      case ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP:
        return this.LBTargetGroup
      case ResourceTypeEnum.MQ_BROKER:
        return this.mqBrokerService
      case ResourceTypeEnum.MQ_CONFIGURATION:
        return this.mqConfigurationService
      case ResourceTypeEnum.DATABASE_CLUSTER:
        return this.databaseClusterService
      case ResourceTypeEnum.CE_APPLICATION:
        return this.applicationService
      case ResourceTypeEnum.DB_ELASTICACHE:
        return this.elastiCacheService
      case ResourceTypeEnum.DB_RDS_CLUSTER_SNAPSHOT:
        return this.rdsClusterSnapshotService
      case ResourceTypeEnum.DB_ELASTICACHE_SNAPSHOT:
        return this.elastiCacheSnapshotService
      case ResourceTypeEnum.ELASTIC_BEANSTALK:
        return this.elastiBeanstalkService
      case ResourceTypeEnum.DB_RDS_OPTION_GROUP:
        return this.rdsDbOptionGroupService
      case ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE:
        return this.rdsDbReservedInstanceService
      case ResourceTypeEnum.ELASTIC_BEANSTALK_VERSION:
        return this.elastiBeanstalkVersionService
      case ResourceTypeEnum.ELASTIC_BEANSTALK_ENV:
        return this.elastiBeanstalkEnvService
      case ResourceTypeEnum.DATABASE_PLATFORM:
        return this.databaseService
      case ResourceTypeEnum.ELASTIC_BEANSTALK_CONFIG_TEMPLATE:
        return this.elastiBeanstalkConfigTemplateService
      case ResourceTypeEnum.DATABASE_CONNECTION_POOL:
        return this.databaseConnectionPoolService
      case ResourceTypeEnum.CONTAINER_K8S_CLUSTER:
        return this.K8sClusterService
      case ResourceTypeEnum.MEDIAPACKAGE_CHANNEL:
        return this.elementalMediapackageChannelService
      case ResourceTypeEnum.MEDIAPACKAGE_ORIGIN_ENDPOINT:
        return this.elementalMediapackageOriginEndpointService
      case ResourceTypeEnum.MEDIAPACKAGE_ASSET:
        return this.elementalMediapackageAssetService
      case ResourceTypeEnum.MEDIAPACKAGE_PACKAGING_CONFIGURATION:
        return this.mediapackagePackagingConfigurationService
      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION:
        return this.cloudFrontDistributionService
      case ResourceTypeEnum.CDN_AWS_CLOUDFRONT_STREAMING_DISTRIBUTION:
        return this.cloudFrontStreamingDistributionService
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_CHANNEL:
        return this.elementalMediaLiveChannelService
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT:
        return this.elementalMediaLiveInputService
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_INPUT_SECURITY_GROUP:
        return this.elementalMediaLiveInputSecurityGroupService
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIACONNECT_FLOW:
        return this.elementalMediaConnectFlowService
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIASTORE_CONTAINER:
        return this.elementalMediaStoreContainerService
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIATAILOR_PLAYBACK_CONFIGURATION:
        return this.elementalMediaTailorPlaybackConfigurationService
      case ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIAPACKAGE_PACKAGING_GROUP:
        return this.elementalMediaPackagePackagingGroupService
      case ResourceTypeEnum.AWS_KMS_ALIAS:
        return this.kmsAliasService
      case ResourceTypeEnum.AWS_KMS_KEY:
        return this.kmsKeyService
      case ResourceTypeEnum.AWS_ECS_CLUSTER:
        return this.ecsClusterService
      case ResourceTypeEnum.AWS_ECS_SERVICE:
        return this.ecsServiceService
      case ResourceTypeEnum.AWS_ECS_TASK:
        return this.ecsTaskService
      case ResourceTypeEnum.AWS_ECS_TASK_DEFINITION:
        return this.ecsTaskDefinitionService
      case ResourceTypeEnum.AWS_ECS_CONTAINER_INSTANCE:
        return this.ecsContainerInstanceService
      case ResourceTypeEnum.STORAGE_BLOB_SERVICE:
        return this.blobServiceStorageService
      case ResourceTypeEnum.EGRESS:
        return this.egressService

      // This is general info, there are no cloudId for this resource
      // case ResourceTypeEnum.AWS_API_GATEWAY_ACCOUNT:
      //   return this.apiGatewayAccountService

      case ResourceTypeEnum.AWS_API_GATEWAY_API_KEY:
        return this.apiGatewayApiKeyService
      case ResourceTypeEnum.AWS_API_GATEWAY_DOMAIN_NAME:
        return this.apiGatewayDomainNameService
      case ResourceTypeEnum.AWS_API_GATEWAY_REST_API:
        return this.apiGatewayRestApiService
      case ResourceTypeEnum.AWS_API_GATEWAY_STAGE:
        return this.apiGatewayStageService
      case ResourceTypeEnum.AWS_API_GATEWAY_USAGE_PLAN:
        return this.apiGatewayUsagePlanService

      // AWS SNS
      case ResourceTypeEnum.AWS_SNS_TOPIC:
        return this.snsTopicService
      case ResourceTypeEnum.AWS_SNS_SUBSCRIPTION:
        return this.snsSubscriptionService

      // AWS SQS Queue
      case ResourceTypeEnum.AWS_SQS_QUEUE:
        return this.sqsQueueService

      // AWS Lambda
      case ResourceTypeEnum.AWS_LAMBDA_FUNCTION:
        return this.lambdaFunctionService
      case ResourceTypeEnum.AWS_LAMBDA_LAYER:
        return this.lambdaLayerService
      case ResourceTypeEnum.AWS_LAMBDA_LAYER_VERSION:
        return this.lambdaLayerVersionService
      case ResourceTypeEnum.AWS_LAMBDA_ALIAS:
        return this.lambdaAliasService
      case ResourceTypeEnum.AWS_LAMBDA_EVENT_SOURCE_MAPPING:
        return this.lambdaEventSourceMappingService

      // AWS Cloudwatch
      case ResourceTypeEnum.AWS_CLOUDWATCH_DASHBOARD:
        return this.cloudwatchDashboardService
      case ResourceTypeEnum.AWS_CLOUDWATCH_ALARM:
        return this.cloudwatchAlarmService
      case ResourceTypeEnum.AWS_CLOUDWATCH_LOG_GROUP:
        return this.cloudwatchLogService
      case ResourceTypeEnum.AWS_CLOUDWATCH_EVENT_RULE:
        return this.cloudwatchEventRuleService

      // AWS Amplify
      case ResourceTypeEnum.AWS_AMPLIFY_APP:
        return this.amplifyAppService
      case ResourceTypeEnum.AWS_AMPLIFY_DOMAIN:
        return this.amplifyDomainService
      case ResourceTypeEnum.AWS_AMPLIFY_BRANCH:
        return this.amplifyBranchService

      // AWS Workspaces
      case ResourceTypeEnum.AWS_WORKSPACES_WORKSPACE:
        return this.workspaceService

      case ResourceTypeEnum.AWS_COGNITO_IDENTITY_POOL:
        return this.cognitoIdentityService
      case ResourceTypeEnum.AWS_COGNITO_USER_POOL:
        return this.cognitoUserPoolService

      case ResourceTypeEnum.AWS_FSX_FILE_SYSTEM:
        return this.fsxFileSystemService

      // AWS SES
      case ResourceTypeEnum.AWS_SES_IDENTITY:
        return this.sesIdentityService
      case ResourceTypeEnum.AWS_SES_CONFIGURATION_SET:
        return this.sesConfigurationsService
      case ResourceTypeEnum.AWS_SES_CONTACT_LIST:
        return this.sesContactListService
      case ResourceTypeEnum.AWS_SES_DEDICATED_IP_POOL:
        return this.sesDedicatedIpPoolService
      case ResourceTypeEnum.AWS_DOCUMENT_DB_INSTANCE:
        return this.documentDbInstanceService
      case ResourceTypeEnum.AWS_DOCUMENT_DB_CLUSTER:
        return this.documentDbClusterService
      case ResourceTypeEnum.AWS_SERECT_MANAGER:
        return this.secretManagerService

      case ResourceTypeEnum.AWS_CLOUDTRAIL:
        return this.cloudTrailService
      case ResourceTypeEnum.AWS_CLOUDFORMATION_STACK:
        return this.cloudFormationStackService
      case ResourceTypeEnum.AWS_CLOUDFORMATION_STACK_SET:
        return this.cloudFormationStackSetService
      // AWS Lightsail
      case ResourceTypeEnum.AWS_LIGHTSAIL_CONTAINER:
        return this.lightsailContainerService
      case ResourceTypeEnum.AWS_LIGHTSAIL_INSTANCES:
        return this.lightsailInstanceService
      case ResourceTypeEnum.AWS_LIGHTSAIL_DATABASES:
        return this.lightsailDatabaseService
      case ResourceTypeEnum.AWS_LIGHTSAIL_DISKS:
        return this.lightsailDiskService
      case ResourceTypeEnum.AWS_LIGHTSAIL_BUCKETS:
        return this.lightsailBucketService
      case ResourceTypeEnum.AWS_LIGHTSAIL_CERTIFICATE:
        return this.lightsailCertificateService
      case ResourceTypeEnum.AWS_LIGHTSAIL_ALARM:
        return this.lightsailAlarmService
      case ResourceTypeEnum.AWS_LIGHTSAIL_DISTRIBUTIONS:
        return this.lightsailDistributionService
      case ResourceTypeEnum.AWS_LIGHTSAIL_LOAD_BALANCER:
        return this.lightsailLoadBalancerService

      // AWS EMR
      case ResourceTypeEnum.AWS_EMR:
        return this.awsErmService

      // AWS Textract
      case ResourceTypeEnum.AWS_TEXTRACT_ADAPTER:
        return this.textractAdapterService
      case ResourceTypeEnum.AWS_TEXTRACT_ADAPTER_VERSION:
        return this.textractAdapterVersionService

      // AWS Comprehend Medical
      case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_ENTITIES_DETECTION_V2_JOB:
        return this.comprehendMedicalEntitiesDetectionV2JobService
      case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_ICD10CM_INFERENCE_JOB:
        return this.comprehendMedicalICD10CMInferenceJobService
      case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_PHI_DETECTION_JOB:
        return this.comprehendMedicalPHIDetectionJobService
      case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_RXNORM_INFERENCE_JOB:
        return this.comprehendMedicalRxNormInferenceJobService
      case ResourceTypeEnum.AWS_COMPREHEND_MEDICAL_SNOMEDCT_INFERENCE_JOB:
        return this.comprehendMedicalSNOMEDCTInferenceJobService

      // AWS Config
      case ResourceTypeEnum.AWS_CONFIG:
        return this.configRuleService

      // AWS Organizations
      case ResourceTypeEnum.AWS_ORGANIZATIONS_ACCOUNT:
        return this.organizationsAccountService
      case ResourceTypeEnum.AWS_ORGANIZATIONS_POLICY:
        return this.organizationsPolicyService
      case ResourceTypeEnum.AWS_ORGANIZATIONS_ROOT:
        return this.organizationsRootService
      case ResourceTypeEnum.AWS_ORGANIZATIONS_UNIT:
        return this.organizationsUnitService

      case ResourceTypeEnum.AWS_IAM_SERVER_CERTIFICATE:
        return this.iamServerCertificateService
      // IAM
      case ResourceTypeEnum.AWS_IAM_VIRTUAL_MFA_DEVICE:
        return this.iamVirtualMfaDeviceService
      case ResourceTypeEnum.AWS_IAM_POLICY:
        return this.iamPolicyService
      case ResourceTypeEnum.AWS_IAM_OPEN_ID_CONNECT_PROVIDER:
        return this.iamOpenIdConnectProviderService
      case ResourceTypeEnum.AWS_IAM_ROLE:
        return this.iamRoleService
      case ResourceTypeEnum.AWS_IAM_INSTANCE_PROFILE:
        return this.iamInstanceProfileService
      case ResourceTypeEnum.AWS_IAM_SAML_PROVIDER:
        return this.iamSamlProviderServiceService

      // WAF V2
      case ResourceTypeEnum.AWS_WAF_V2_IPSET:
        return this.wafV2IPSetService
      case ResourceTypeEnum.AWS_WAF_V2_WEB_ACL:
        return this.wafV2WebACLService
      case ResourceTypeEnum.AWS_WAF_V2_RULE_GROUP:
        return this.wafV2RuleGroupService
      case ResourceTypeEnum.AWS_WAF_V2_REGEX_PATTERN_SET:
        return this.wafV2RegexPatternSetService

      // Open Search
      case ResourceTypeEnum.AWS_OPENSEARCH_DOMAIN:
        return this.openSearchDomainService
      case ResourceTypeEnum.AWS_OPENSEARCH_PACKAGE:
        return this.openSearchPackageService
      case ResourceTypeEnum.AWS_OPENSEARCH_VPC_ENDPOINT:
        return this.openSearchVPCEndpointService
      case ResourceTypeEnum.AWS_OPENSEARCH_RESVERVED_INSTANCE:
        return this.openSearchReservedInstanceService

      // AWS OpenSearch Serverless
      case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_COLLECTION:
        return this.openSearchServerlessCollectionService
      case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_SAML_AUTH:
        return this.openSearchServerlessSAMLAuthService
      case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_ACCESS_POLICY:
        return this.openSearchServerlessAccessPolicyService
      case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_ENCRYPTION_POLICY:
        return this.openSearchServerlessEncryptionPolicyService
      case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_NETWORK_POLICY:
        return this.openSearchServerlessNetworkPolicyService
      case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_LIFECYCLE_POLICY:
        return this.openSearchServerlessLifecyclePolicyService
      case ResourceTypeEnum.AWS_OPENSEARCH_SERVERLESS_VPC_ENDPOINT:
        return this.openSearchServerlessVPCEndpointService

      // AWS Glue
      case ResourceTypeEnum.AWS_GLUE_DATABASE:
        return this.glueDatabaseService
      case ResourceTypeEnum.AWS_GLUE_TABLE:
        return this.glueTableService
      case ResourceTypeEnum.AWS_GLUE_SCHEMA_REGISTRY:
        return this.glueSchemaRegistryService
      case ResourceTypeEnum.AWS_GLUE_SCHEMA:
        return this.glueSchemaService
      case ResourceTypeEnum.AWS_GLUE_CRAWLER:
        return this.glueCrawlerService
      case ResourceTypeEnum.AWS_GLUE_JOB:
        return this.glueJobService
      case ResourceTypeEnum.AWS_GLUE_TRIGGER:
        return this.glueTriggerService

      // AWS Redshift
      case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER:
        return this.redshiftClusterService
      case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_PARAMETER_GROUP:
        return this.redshiftClusterParamaterGroupService
      case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SECURITY_GROUP:
        return this.redshiftClusterSecurityGroupService
      case ResourceTypeEnum.AWS_REDSHIFT_CLUSTER_SUBNET_GROUP:
        return this.redshiftClusterSubnetGroupService
      case ResourceTypeEnum.AWS_REDSHIFT_HSM_CLIENT_CERTIFICATE:
        return this.redshiftClusterHSMClientCertificateService

      // AWS DMS
      case ResourceTypeEnum.AWS_DMS_CERTIFICATE:
        return this.dmsCertificateService
      case ResourceTypeEnum.AWS_DMS_ENDPOINT:
        return this.dmsEndpointService
      case ResourceTypeEnum.AWS_DMS_EVENT_SUBSCRIPTION:
        return this.dmsEventSubscriptionService
      case ResourceTypeEnum.AWS_DMS_REPLICATION_INSTANCE:
        return this.dmsReplicationInstanceService
      case ResourceTypeEnum.AWS_DMS_REPLICATION_SUBNET_GROUP:
        return this.dmsReplicationSubnetGroupService
      case ResourceTypeEnum.AWS_DMS_REPLICATION_TASK:
        return this.dmsReplicationTaskService

      default:
        return null
    }
  }
}
