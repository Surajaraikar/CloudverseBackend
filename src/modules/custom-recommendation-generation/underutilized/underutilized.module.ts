import { CloudResourcesModule } from '@modules/cloud-resources/cloud-resources.module'
import { ThresholdSettingTenantModule } from '@modules/threshold-setting-tenant/threshold-setting-tenant.module'
import { Module } from '@nestjs/common'
import { BasedRuleModule } from '../based-rule/based-rule.module'
import { UnderutilizedService } from './underutilized.service'
import { UnderutilizedDynamoDbService } from './dynamo-db/dynamo-db.service'
import { UnderutilizedVolumeService } from './volume/volume.service'
import { UnderutilizedVMService } from './vm/vm.service'
import { UnderutilizedRDSService } from './rds/rds.service'
import { UnderutilizedECSService } from './ecs/ecs.service'
import { UnderutilizedNatGatewayService } from './nat-gateway/nat-gateway.service'
import { UnderutilizedRedshiftService } from './redshift/redshift.service'
import { UnderutilizedK8sNodeService } from './k8s/k8s-node.service'
import { UnderutilizedElasticacheService } from './elasticache/elasticache.service'
import { UnderutilizedOpensearchService } from './opensearch/opensearch.service'
import { UnderutilizedS3Service } from './s3/s3.service'
import { UnderutilizedAzureCacheService } from './azure-cache/azure-cache.service'
import { UnderutilizedCloudFunctionService } from './cloud-function/cloud-function.service'
import { UnderutilizedSnowflakeWarehouseService } from './snowflake/snowflake.service'
import { UnderutilizedDatabricksClusterService } from './databricks-cluster/databricks-cluster.service'
@Module({
  imports: [
    ThresholdSettingTenantModule,
    BasedRuleModule,
    CloudResourcesModule,
  ],
  providers: [
    UnderutilizedService,
    UnderutilizedDynamoDbService,
    UnderutilizedVolumeService,
    UnderutilizedVMService,
    UnderutilizedRDSService,
    UnderutilizedECSService,
    UnderutilizedNatGatewayService,
    UnderutilizedRedshiftService,
    UnderutilizedK8sNodeService,
    UnderutilizedElasticacheService,
    UnderutilizedOpensearchService,
    UnderutilizedS3Service,
    UnderutilizedAzureCacheService,
    UnderutilizedCloudFunctionService,
    UnderutilizedSnowflakeWarehouseService,
    UnderutilizedDatabricksClusterService,
  ],
  exports: [UnderutilizedService],
})
export class UnderutilizedModule {}
