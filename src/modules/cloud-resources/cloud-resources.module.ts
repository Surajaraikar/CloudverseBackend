import { Module } from '@nestjs/common'
import { CloudCostModule } from '../cloud-cost/cloud-cost.module'
import { DataMappingModule } from '../data-mapping/data-mapping.module'
import { TaggingModule } from '../data-mapping/tagging/tagging.module'
import { HelperModule } from '../helper/helper.module'
import { JobInfoModule } from '../job-info/job-info.module'
import { QueueModule } from '../queue/queue.module'
import { RegionMappingModule } from '../region-mapping/region-mapping.module'
import { ResourceTypeService } from '../resource-type/resource-type.service'
import { TagMappingService } from '../tag-mapping/tag-mapping.service'
import { TagModule } from '../tag/tag.module'
import { ElasticIpsModule } from './ce/elastic-ips/elastic-ips.module'
import { FirewallsModule } from './ce/firewalls/firewalls.module'
import { GlobalAddressModule } from './ce/global-address/global-address.module'
import { HostsModule } from './ce/hosts/hosts.module'
import { ImagesModule } from './ce/images/images.module'
import { InstancesModule } from './ce/instances/instances.module'
import { LoadBalancersApplicationModule } from './ce/load-balancers-application/load-balancers-application.module'
import { LoadBalancersElasticIpsModule } from './ce/load-balancers-elastic-ips/load-balancers-elastic-ips.module'
import { LoadBalancersNetworkModule } from './ce/load-balancers-network/load-balancers-network.module'
import { LoadBalancersModule } from './ce/load-balancers/load-balancers.module'
import { NetworkInterfaceModule } from './ce/network-interface/network-interface.module'
import { NetworksModule } from './ce/networks/networks.module'
import { RegionsModule } from './ce/regions/regions.module'
import { ReservedInstancesModule } from './ce/reserved-instances/reserved-instances.module'
import { SecurityGroupsModule } from './ce/security-groups/security-groups.module'
import { SnapshotsModule } from './ce/snapshots/snapshots.module'
import { SpotInstanceModule } from './ce/spot-instance/spot-instance.module'
import { SubnetsModule } from './ce/subnets/subnets.module'
import { VolumesModule } from './ce/volumes/volumes.module'
import { ZonesModule } from './ce/zones/zones.module'
import { CloudResourcesResolver } from './cloud-resources.resolver'
import { CloudResourcesService } from './cloud-resources.service'
import { CassandraModule } from './db/cassandra/cassandra.module'
import { DdsModule } from './db/dds/dds.module'
import { DynamodbModule } from './db/dynamodb/dynamodb.module'
import { GaussdbModule } from './db/gaussdb/gaussdb.module'
import { InfluxModule } from './db/influx/influx.module'
import { MongoModule } from './db/mongo/mongo.module'
import { RdsInstanceModule } from './db/rds-instance/rds-instance.module'
import { RdsModule } from './db/rds/rds.module'
import { RdsSnapshotModule } from './db/rds-snapshot/rds-snapshot.module'
import { RdsEventSubscriptionModule } from './db/rds-event-subscription/rds-event-subscription.module'
import { RedisModule } from './db/redis/redis.module'
import { ResourceRouting } from './factories/resource-routing.factory'
import { DnsPrivateModule } from './network/dns-private/dns-private.module'
import { DnsPublicModule } from './network/dns-public/dns-public.module'
import { DomainModule } from './network/domain/domain.module'
import { HealthCheckModule } from './network/health-check/health-check.module'
import { HostedZoneModule } from './network/hosted-zone/hosted-zone.module'
import { WafModule } from './network/web-application-firewall/web-application-firewall.module'
import { FileStorageModule } from './storage/file/file-storage.module'
import { ObjectStorageModule } from './storage/object/object-storage.module'
import { S3GlacierVaultModule } from './storage/s3-glacier-vault/s3-glacier-vault.module'
import { MariadbModule } from './db/mariadb/mariadb.module'
import { MysqlModule } from './db/mysql/mysql.module'
import { PostgresqlModule } from './db/postgresql/postgresql.module'
import { DatasetModule } from './big-query/dataset/dataset.module'
import { BigQueryTableModule } from './big-query/table/table.module'
import { ObjectBucketModule } from './storage/object-bucket/object-bucket.module'
import { DataShareModule } from './storage/data-share/data-share.module'
import { UgoEvaluationProjectModule } from './db/ugo-evaluation-project/ugo-evaluation-project.module'
import { UgoMigrationProjectModule } from './db/ugo-migration-project/db-ugo-migration-project.module'
import { BlobStorageModule } from './storage/blob-storage/blob-storage.module'
import { TableStorageModule } from './storage/table-storage/table-storage.module'
import { SqlModule } from './db/sql/sql.module'
import { CosmosDbModule } from './db/cosmos-db/cosmos-db.module'
import { SQLDatabaseModule } from './db/sql-database/sql-database.module'
import { SQLUserModule } from './db/sql-user/sql-user.module'
import { SqlVirtualMachineModule } from './db/sql-virtual-machine/sql-virtual-machine.module'
import { SqlManageInstanceModule } from './db/sql-manage-instance/sql-manage-instance.module'
import { PubSubModule } from './pubsub/pubsub.module'
import { BackendModule } from './ce/backend/backend.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { ClickHouseModule } from '@modules/clickhouse/clickhouse.module'
import { CloudResourcesController } from '@modules/cloud-resources/cloud-resources.controller'
import { RdsClusterParamGroupModule } from './db/rds-cluster-param-group/rds-cluster-param-group.module'
import { RdsParamGroupModule } from './db/rds-param-group/rds-param-group.module'
import { ResolverRuleModule } from './network/resolver-rule/resolver-rule.module'
import { RdsDbSubnetGroupModule } from './db/rds-db-subnet-group/rds-db-subnet-group.module'
import { LoadBalancersTargetGroupModule } from './ce/load-balancers-target-group/load-balancers-target-group.module'
import { ElasticCachesModule } from './db/elastic-cache/elastic-cache.module'
import { RdsClusterSnapshotModule } from './db/rds-cluster-snapshot/rds-cluster-snapshot.module'
import { RdsSecurityGroupModule } from './db/rds-security-group/rds-security-group.module'
import { MqBrokerModule } from './platform/mq-broker/mq-broker.module'
import { MqConfigurationModule } from './platform/mq-configuration/mq-configuration.module'
import { ResolverEndpointModule } from './network/resolver-endpoint/resolver-endpoint.module'
import { ElasticCacheSnapshotsModule } from './db/elastic-cache-snapshot/elastic-cache-snapshot.module'
import { ApplicationModule } from './ce/application/application.module'
import { DatabaseClusterModule } from './platform/database-cluster/database-cluster.module'
import { RdsDbReservedInstanceModule } from './db/rds-db-reserved-instance/rds-db-reserved-instance.module'
import { RdsDbOptionGroupModule } from './db/rds-db-option-group/rds-db-option-group.module'
import { ElasticBeanstalkModule } from './platform/elastic-beanstalk-application/elastic-beanstalk.module'
import { ElasticBeanstalkVersionModule } from './platform/elastic-beanstalk-versions/elastic-beanstalk-version.module'
import { ElasticBeanstalkEnvModule } from './platform/elastic-beanstalk-environment/elastic-beanstalk-env.module'
import { DatabaseModule } from './platform/database/database.module'
import { ElasticBeanstalkConfigTemplateModule } from './platform/elastic-beanstalk-config-template/elastic-beanstalk-config-template.module'
import { DatabaseConnectionPoolModule } from './platform/database-connection-pool/database-connection-pool.module'
import { K8sClusterModule } from './container/k8s-cluster/k8s-cluster.module'
import { K8sNodeModule } from './container/node/k8s-node.module'
import { StateObservationService } from './state-observations/state-observations.service'
import { CloudFrontDistributionModule } from './cdn/cloudfront/cloudfront-distribution/cloudfront-distribution.module'
import { CloudFrontStreamingDistributionModule } from './cdn/cloudfront/cloudfront-streaming-distribution/cloudfront-streaming-distribution.module'
import { ElementalMediapackageAssetModule } from './platform/elemental-mediapackage-asset/elemental-mediapackage-asset.module'
import { ElementalMediapackageChannelModule } from './platform/elemental-mediapackage-channel/elemental-mediapackage-chanel.module'
import { ElementalMediapackageOriginEndpointModule } from './platform/elemental-mediapackage-origin-endpoint/elemental-mediapackage-origin-endpoint.module'
import { ElementalMediaLiveChannelModule } from './platform/elemental-medialive-channel/elemental-medialive-channel.module'
import { ElementalMediaLiveInputModule } from './platform/elemental-medialive-input/elemental-medialive-input.module'
import { ElementalMediaLiveInputSecurityGroupModule } from './platform/elemental-medialive-input-security-group/elemental-medialive-input-security-group.module'
import { ElementalMediaConnectFlowModule } from './platform/elemental-mediaconnect-flow/elemental-mediaconnect-flow.module'
import { ElementalMediaStoreContainerModule } from './platform/elemental-mediastore-container/elemental-mediastore-container.module'
import { ElementalMediaTailorPlaybackConfigurationModule } from './platform/elemental-mediatailor-playback-configuration/elemental-mediatailor-playback-configuration.module'
import { MediapackagePackagingConfigurationModule } from './platform/mediapackage-packaging-configuration/mediapackage-packaging-configuration.module'
import { ElementalMediaPackagePackagingGroupModule } from './platform/elemental-mediapackage-packaging-group/elemental-mediapackage-packaging-group.module'
import { CostDailyModule } from '../cloud-cost/cost-daily/cost-daily.module'
import { SnapshotResourceModule } from '@modules/snapshot-resource/snapshot-resource.module'
import { KmsAliasModule } from './platform/kms-alias/kms-alias.module'
import { KmsKeyModule } from './platform/kms-key/kms-key.module'
import { EcsClusterModule } from './platform/ecs/ecs-cluster/ecs-cluster.module'
import { EcsServiceModule } from './platform/ecs/ecs-service/ecs-service.module'
import { EcsTaskModule } from './platform/ecs/ecs-task/ecs-task.module'
import { EcsTaskDefinitionModule } from './platform/ecs/ecs-task-definition/ecs-task.module'
import { EcsContainerInstanceModule } from './platform/ecs/ecs-container-instance/ecs-container-instance.module'
import { BlobServiceStorageModule } from './storage/blob-service-storage/blob-service-storage.module'
import { ApiGatewayAccountModule } from './platform/api-gateway/api-gateway-account/api-gateway-account.module'
import { ApiGatewayApiKeyModule } from './platform/api-gateway/api-gateway-api-key/api-gateway-api-key.module'
import { ApiGatewayDomainNameModule } from './platform/api-gateway/api-gateway-domain-name/api-gateway-domain-name.module'
import { ApiGatewayRestApiModule } from './platform/api-gateway/api-gateway-rest-api/api-gateway-rest-api.module'
import { ApiGatewayStageModule } from './platform/api-gateway/api-gateway-stage/api-gateway-stage.module'
import { ApiGatewayUsagePlanModule } from './platform/api-gateway/api-gateway-usage-plan/api-gateway-usage-plan.module'
import { SNSModule } from '@modules/cloud-resources/aws/sns/sns.module'
import { EgressModule } from './traffic/egress/egress.module'
import { SQSModule } from '@modules/cloud-resources/aws/sqs/sqs-queue.module'
import { DocumentDbModule } from './aws/document-db/document-db.module'
import { SecretManagerModule } from './aws/secret-manager/secret-manager.module'
import { LambdaModule } from '@modules/cloud-resources/aws/lambda/lambda.module'
import { SESModule } from '@modules/cloud-resources/aws/ses/ses.module'
import { CloudwatchModule } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch.module'
import { AmplifyModule } from '@modules/cloud-resources/aws/amplify/amplify.module'
import { WorkspaceModule } from '@modules/cloud-resources/aws/workspace/workspace.module'
import { CognitoModule } from '@modules/cloud-resources/aws/cognito/cognito.module'
import { FSxModule } from '@modules/cloud-resources/aws/fsx/fsx.module'
import { CloudtrailModule } from '@modules/cloud-resources/aws/cloudtrail/cloudtrail.module'
import { ExportModule } from '@modules/export/export.module'
import { LightsailModule } from '@modules/cloud-resources/aws/lightsail/lightsail.module'
import { CloudFormationStackModule } from '@modules/cloud-resources/aws/cloudformation/cloudformation-stack/cloudformation-stack.module'
import { CloudformationStackSetModule } from '@modules/cloud-resources/aws/cloudformation/cloudformation-stackset/cloudformation-stackset.module'
import { IAMModule } from '@modules/cloud-resources/aws/iam/iam.module'
import { TextractAdapterModule } from '@modules/cloud-resources/aws/textract/adapter/textract-adapter.module'
import { TextractAdapterVersionModule } from '@modules/cloud-resources/aws/textract/adapter-version/textract-adapter-version.module'
import { ComprehendMedicalEntitiesDetectionV2JobModule } from '@modules/cloud-resources/aws/comprehendmedical/entities-detection-v2-job/entities-detection-job-v2.module'
import { ComprehendMedicalICD10CMInferenceJobModule } from '@modules/cloud-resources/aws/comprehendmedical/icd10cm-inference-job/icd10cm-inference-job.module'
import { ComprehendMedicalPHIDetectionJobModule } from '@modules/cloud-resources/aws/comprehendmedical/phi-detection-job/phi-detection-job.module'
import { ComprehendMedicalRxNormInferenceJobModule } from '@modules/cloud-resources/aws/comprehendmedical/rx-norm-inference-job/rx-norm-inference-job.module'
import { ComprehendMedicalSNOMEDCTInferenceJobModule } from '@modules/cloud-resources/aws/comprehendmedical/snomedct-inference-job/snomedct-inference-job.module'
import { DrsModule } from '@modules/cloud-resources/aws/drs/drs.module'
import { OrganizationsAccountModule } from './aws/organizations/organizations-account/organizations-account.module'
import { OrganizationsPolicyModule } from '@modules/cloud-resources/aws/organizations/organizations-policy/organizations-policy.module'
import { OrganizationsRootModule } from '@modules/cloud-resources/aws/organizations/organizations-root/organizations-root.module'
import { OrganizationsUnitModule } from '@modules/cloud-resources/aws/organizations/organizations-unit/organizations-unit.module'
import { ConfigModule } from '@modules/cloud-resources/aws/config/config.module'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'
import { WAFV2IPSetModule } from '@modules/cloud-resources/aws/waf-v2/waf-v2-ipset/waf-v2-ipset.module'
import { WAFV2WebACLModule } from '@modules/cloud-resources/aws/waf-v2/waf-v2-web-acl/waf-v2-web-acl.module'
import { WAFV2RuleGroupModule } from '@modules/cloud-resources/aws/waf-v2/waf-v2-rule-group/waf-v2-rule-group.module'
import { WAFV2RegexPatternSetModule } from '@modules/cloud-resources/aws/waf-v2/waf-v2-web-regex-patttern-set/waf-v2-web-regex-patttern-set.module'
import { OpenSearchDomainModule } from '@modules/cloud-resources/aws/open-search/open-search-domain/open-search-domain.module'
import { OpenSearchPackageModule } from '@modules/cloud-resources/aws/open-search/open-search-package/open-search-package.module'
import { OpenSearchVPCEndpointModule } from '@modules/cloud-resources/aws/open-search/open-search-vpc-endpoint/open-search-vpc-endpoint.module'
import { OpenSearchReservedInstanceModule } from '@modules/cloud-resources/aws/open-search/open-search-reserved-instances/open-search-reserved-instances.module'
import { OpenSearchServerlessCollectionModule } from '@modules/cloud-resources/aws/open-search-serverless/os-serverless-collection/os-serverless-collection.module'
import { OpenSearchServerlessSAMLAuthModule } from '@modules/cloud-resources/aws/open-search-serverless/os-serverless-saml-auth/os-serverless-saml-auth.module'
import { OpenSearchServerlessAccessPolicyModule } from '@modules/cloud-resources/aws/open-search-serverless/os-serverless-access-policy/os-serverless-access-policy.module'
import { OpenSearchServerlessEncryptionPolicyModule } from '@modules/cloud-resources/aws/open-search-serverless/os-serverless-encryption-policy/os-serverless-encryption-policy.module'
import { OpenSearchServerlessNetworkPolicyModule } from '@modules/cloud-resources/aws/open-search-serverless/os-serverless-network-policy/os-serverless-network-policy.module'
import { OpenSearchServerlessLifecyclePolicyModule } from '@modules/cloud-resources/aws/open-search-serverless/os-serverless-lifecycle-policy/os-serverless-lifecycle-policy.module'
import { OpenSearchServerlessVPCEndpointModule } from '@modules/cloud-resources/aws/open-search-serverless/os-serverless-vpc-endpoint/os-serverless-vpc-endpoint.module'
import { GlueDatabaseModule } from '@modules/cloud-resources/aws/glue/glue-database/glue-database.module'
import { GlueTableModule } from '@modules/cloud-resources/aws/glue/glue-table/glue-table.module'
import { GlueSchemaRegistryModule } from '@modules/cloud-resources/aws/glue/glue-schema-registry/glue-schema-registry.module'
import { GlueSchemaModule } from '@modules/cloud-resources/aws/glue/glue-schema/glue-schema.module'
import { GlueCrawlerModule } from '@modules/cloud-resources/aws/glue/glue-crawler/glue-crawler.module'
import { GlueJobModule } from '@modules/cloud-resources/aws/glue/glue-job/glue-job.module'
import { GlueTriggerModule } from '@modules/cloud-resources/aws/glue/glue-trigger/glue-trigger.module'
import { RedshiftClusterModule } from '@modules/cloud-resources/aws/redshift/redshift-cluster/redshift-cluster.module'
import { RedshiftClusterParamaterGroupModule } from '@modules/cloud-resources/aws/redshift/redshift-cluster-paramater-group/redshift-cluster-paramater-group.module'
import { RedshiftClusterSecurityGroupModule } from '@modules/cloud-resources/aws/redshift/redshift-cluster-security-group/redshift-cluster-security-group.module'
import { RedshiftClusterSubnetGroupModule } from '@modules/cloud-resources/aws/redshift/redshift-cluster-subnet-group/redshift-cluster-subnet-group.module'
import { RedshiftClusterHSMClientCertificateModule } from '@modules/cloud-resources/aws/redshift/redshift-cluster-hsm-client-certificate/redshift-cluster-hsm-client-certificate.module'
import { DMSCertificateModule } from '@modules/cloud-resources/aws/dms/dms-certificate/dms-cerificate.module'
import { DMSEndpointModule } from '@modules/cloud-resources/aws/dms/dms-endpoint/dms-endpoint.module'
import { DMSEventSubscriptionModule } from '@modules/cloud-resources/aws/dms/dms-event-subscription/dms-event-subscription.module'
import { DMSReplicationInstanceModule } from '@modules/cloud-resources/aws/dms/dms-replication-instance/dms-replication-instance.module'
import { DMSReplicationSubnetGroupModule } from '@modules/cloud-resources/aws/dms/dms-replication-subnet-group/dms-replication-subnet-group.module'
import { DMSReplicationTaskModule } from '@modules/cloud-resources/aws/dms/dms-replication-task/dms-replication-task.module'
import { AwsEmrModule } from '@modules/cloud-resources/aws/emr/aws-emr.module'
import { NatGatewayModule } from './ce/nat-gateway/nat-gateway.module'
@Module({
  imports: [
    JobInfoModule,
    InstancesModule,
    ElasticIpsModule,
    VolumesModule,
    NetworksModule,
    RegionsModule,
    ZonesModule,
    DataMappingModule,
    TagModule,
    TaggingModule,
    RegionMappingModule,
    HelperModule,
    CloudCostModule,
    QueueModule,
    SnapshotsModule,
    FirewallsModule,
    ReservedInstancesModule,
    NetworkInterfaceModule,
    NatGatewayModule,
    SpotInstanceModule,
    SecurityGroupsModule,
    SubnetsModule,
    ImagesModule,
    HostsModule,
    GlobalAddressModule,
    LoadBalancersModule,
    LoadBalancersApplicationModule,
    LoadBalancersNetworkModule,
    LoadBalancersElasticIpsModule,
    RdsModule,
    MongoModule,
    RedisModule,
    CassandraModule,
    InfluxModule,
    ObjectStorageModule,
    FileStorageModule,
    WafModule,
    DnsPublicModule,
    DnsPrivateModule,
    DdsModule,
    RdsInstanceModule,
    GaussdbModule,
    UgoEvaluationProjectModule,
    UgoMigrationProjectModule,
    DynamodbModule,
    DomainModule,
    HostedZoneModule,
    HealthCheckModule,
    S3GlacierVaultModule,
    MqBrokerModule,
    MqConfigurationModule,
    MariadbModule,
    MysqlModule,
    PostgresqlModule,
    DatasetModule,
    BigQueryTableModule,
    ObjectBucketModule,
    DataShareModule,
    BlobStorageModule,
    TableStorageModule,
    SqlModule,
    CosmosDbModule,
    SQLDatabaseModule,
    SQLUserModule,
    SqlVirtualMachineModule,
    SqlManageInstanceModule,
    PubSubModule,
    BackendModule,
    RedisCacheModule,
    ClickHouseModule,
    RdsClusterParamGroupModule,
    RdsParamGroupModule,
    ResolverRuleModule,
    RdsDbSubnetGroupModule,
    LoadBalancersTargetGroupModule,
    RdsSnapshotModule,
    ElasticCachesModule,
    RdsEventSubscriptionModule,
    RdsClusterSnapshotModule,
    RdsSecurityGroupModule,
    ResolverEndpointModule,
    ElasticCacheSnapshotsModule,
    ElasticBeanstalkModule,
    DatabaseClusterModule,
    RdsDbReservedInstanceModule,
    RdsDbOptionGroupModule,
    ElasticBeanstalkVersionModule,
    ElasticBeanstalkEnvModule,
    DatabaseModule,
    ElasticBeanstalkConfigTemplateModule,
    ApplicationModule,
    DatabaseConnectionPoolModule,
    K8sClusterModule,
    K8sNodeModule,
    CloudFrontDistributionModule,
    CloudFrontStreamingDistributionModule,
    ElementalMediapackageOriginEndpointModule,
    ElementalMediapackageChannelModule,
    ElementalMediapackageAssetModule,
    ElementalMediaPackagePackagingGroupModule,
    ElementalMediaLiveChannelModule,
    ElementalMediaLiveInputModule,
    ElementalMediaLiveInputSecurityGroupModule,
    ElementalMediaConnectFlowModule,
    ElementalMediaStoreContainerModule,
    ElementalMediaTailorPlaybackConfigurationModule,
    MediapackagePackagingConfigurationModule,
    CostDailyModule,
    SnapshotResourceModule,
    KmsAliasModule,
    KmsKeyModule,
    EcsClusterModule,
    EcsServiceModule,
    EcsTaskModule,
    EcsTaskDefinitionModule,
    EcsContainerInstanceModule,
    BlobServiceStorageModule,
    EgressModule,
    ApiGatewayAccountModule,
    ApiGatewayApiKeyModule,
    ApiGatewayDomainNameModule,
    ApiGatewayRestApiModule,
    ApiGatewayStageModule,
    ApiGatewayUsagePlanModule,
    SNSModule,
    SQSModule,
    SESModule,
    DocumentDbModule,
    SecretManagerModule,
    LambdaModule,
    CloudwatchModule,
    CloudFormationStackModule,
    CloudformationStackSetModule,
    ComprehendMedicalEntitiesDetectionV2JobModule,
    ComprehendMedicalICD10CMInferenceJobModule,
    ComprehendMedicalPHIDetectionJobModule,
    ComprehendMedicalRxNormInferenceJobModule,
    ComprehendMedicalSNOMEDCTInferenceJobModule,
    AmplifyModule,
    WorkspaceModule,
    CognitoModule,
    FSxModule,
    CloudtrailModule,
    ExportModule,
    LightsailModule,
    IAMModule,
    TextractAdapterModule,
    TextractAdapterVersionModule,
    DrsModule,
    ConfigModule,
    OrganizationsAccountModule,
    OrganizationsPolicyModule,
    OrganizationsRootModule,
    OrganizationsUnitModule,
    WAFV2IPSetModule,
    WAFV2WebACLModule,
    WAFV2RuleGroupModule,
    WAFV2RegexPatternSetModule,
    OpenSearchDomainModule,
    OpenSearchPackageModule,
    OpenSearchVPCEndpointModule,
    OpenSearchReservedInstanceModule,
    OpenSearchServerlessCollectionModule,
    OpenSearchServerlessSAMLAuthModule,
    OpenSearchServerlessAccessPolicyModule,
    OpenSearchServerlessEncryptionPolicyModule,
    OpenSearchServerlessNetworkPolicyModule,
    OpenSearchServerlessLifecyclePolicyModule,
    OpenSearchServerlessVPCEndpointModule,
    GlueDatabaseModule,
    GlueTableModule,
    GlueSchemaRegistryModule,
    GlueSchemaModule,
    GlueCrawlerModule,
    GlueJobModule,
    GlueTriggerModule,
    RedshiftClusterModule,
    RedshiftClusterParamaterGroupModule,
    RedshiftClusterSecurityGroupModule,
    RedshiftClusterSubnetGroupModule,
    RedshiftClusterHSMClientCertificateModule,
    DMSCertificateModule,
    DMSEndpointModule,
    DMSEventSubscriptionModule,
    DMSReplicationInstanceModule,
    DMSReplicationSubnetGroupModule,
    DMSReplicationTaskModule,
    AwsEmrModule,
  ],
  controllers: [CloudResourcesController],
  providers: [
    CloudResourcesService,
    CloudResourcesResolver,
    ResourceRouting,
    ResourceTypeService,
    TagMappingService,
    StateObservationService,
    CloudAuthAwsService,
    SecurityService,
  ],
  exports: [CloudResourcesService, StateObservationService],
})
export class CloudResourcesModule {}
