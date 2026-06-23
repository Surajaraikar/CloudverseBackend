import { CloudResourcesModule } from '@modules/cloud-resources/cloud-resources.module'
import { ThresholdSettingTenantModule } from '@modules/threshold-setting-tenant/threshold-setting-tenant.module'
import { Module } from '@nestjs/common'
import { BasedRuleModule } from '../based-rule/based-rule.module'
import { IdleResourceService } from './idle-resource.service'
import { IdleSnapshot } from './idle-snapshot/idle-snapshot.service'
import { IdleVM } from './idle-vm/idle-vm.service'
import { IdleNetwork } from './idle-network/idle-network.service'
import { IdleRDS } from './idle-rds/idle-rds.service'
import { IdleDynamoDb } from './idle-dynamo-db/idle-dynamo-db.service'
import { IdleEIP } from './idle-eip/idle-eip.service'
import { IdleVolume } from './idle-volume/idle-volume.service'
import { IdleS3 } from './idle-s3/idle-s3.service'
import { IdleNatGateway } from './idle-nat-gateway/idle-nat-gateway.service'
import { IdleLoadBalancer } from './idle-loadbalancer/idle-loadbalancer.service'
import { IdleK8s } from './idle-k8s/idle-k8s.service'
import { IdleRedshift } from './idle-redshift/idle-redshift.service'
import { IdleSynapseAnalytics } from './idle-synapse-analytics/idle-synapse-analytics.service'
import { IdleElasticache } from './idle-elasticache/idle-elasticache.service'
import { IdleAzureCache } from './idle-azure-cache/idle-azure-cache.service'
import { IdleCloudFunction } from './idle-cloud-function/idle-cloud-function.service'
import { IdleSnowflakeWarehouse } from './idle-snowflake/idle-snowflake.service'
import { IdleDatabricksClusterService } from './idle-databricks-cluster/idle-databricks-cluster.service'
@Module({
  imports: [
    ThresholdSettingTenantModule,
    BasedRuleModule,
    CloudResourcesModule,
  ],
  providers: [
    IdleResourceService,
    IdleVM,
    IdleSnapshot,
    IdleNetwork,
    IdleRDS,
    IdleDynamoDb,
    IdleEIP,
    IdleVolume,
    IdleS3,
    IdleNatGateway,
    IdleLoadBalancer,
    IdleK8s,
    IdleRedshift,
    IdleSynapseAnalytics,
    IdleElasticache,
    IdleAzureCache,
    IdleCloudFunction,
    IdleSnowflakeWarehouse,
    IdleDatabricksClusterService,
  ],
  exports: [IdleResourceService],
})
export class IdleResourceModule {}
