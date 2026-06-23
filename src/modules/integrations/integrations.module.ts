import { Module } from '@nestjs/common'
import { IntegrationsService } from './integrations.service'
import { IntegrationsResolver } from './integrations.resolver'
import { CloudResourcesModule } from '../cloud-resources/cloud-resources.module'
import { JobInfoModule } from '../job-info/job-info.module'
import { CloudCostModule } from '../cloud-cost/cloud-cost.module'
import { CloudAuthModule } from '../cloud-auth/cloud-auth.module'
import { IntegrationsController } from './integrations.controller'
import { QueueModule, rabbitMqModule } from '../queue/queue.module'
import { JobScheduleModule } from '../job-schedule/job-schedule.module'
import { AuditLogModule } from '../audit-log/audit-log.module'
import { RecommendationsModule } from '../recommendations/recommendations.module'
import { InsightsModule } from '../recommendations/insights/insights.module'
import { ResourceMetricsModule } from '../resource-metrics/resource-metrics.module'
import { StatisticModule } from '../statistic/statistic.module'
import { CronicleJobConfigFactory } from './factories/cronicle-job-config.factory'
import { SecurityModule } from '../security/security.module'
import { ProductMappingModule } from '@modules/product-mapping/product-mapping.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { DataFilterModule } from '../data-filter/data-filter.module'
import { K8sClusterModule } from '@modules/cloud-resources/container/k8s-cluster/k8s-cluster.module'
import { K8sPodModule } from '../cloud-resources/container/pod/k8s-pod.module'
import { K8sNamespaceModule } from '../cloud-resources/container/namespace/k8s-namespace.module'
import { ThresholdObservationModule } from '@modules/custom-recommendations/threshold-observation/threshold-observation.module'
import { CustomRecommendationGenerationModule } from '@modules/custom-recommendation-generation/custom-recommendation-generation.module'
import { CostDailyModule } from '../cloud-cost/cost-daily/cost-daily.module'
import { TaggingModule } from '@modules/data-mapping/tagging/tagging.module'
import { SnapshotCommonServiceModule } from '@modules/snapshot-common-service/snapshot-common-service.module'
import { SnapshotProductModule } from '@modules/snapshot-product/snapshot-product.module'
import { CommonCostAllocationModule } from '@modules/financial-management/common-cost-allocation/common-cost-allocation.module'
import { SubOrganizationService } from '@modules/sub-organization/sub-organization.service'

@Module({
  controllers: [IntegrationsController],
  imports: [
    RecommendationsModule,
    CloudResourcesModule,
    JobInfoModule,
    CloudCostModule,
    CloudAuthModule,
    rabbitMqModule,
    QueueModule,
    JobScheduleModule,
    AuditLogModule,
    InsightsModule,
    ResourceMetricsModule,
    StatisticModule,
    SecurityModule,
    ProductMappingModule,
    RedisCacheModule,
    DataFilterModule,
    K8sClusterModule,
    K8sPodModule,
    K8sNamespaceModule,
    ThresholdObservationModule,
    CustomRecommendationGenerationModule,
    TaggingModule,
    CostDailyModule,
    SnapshotCommonServiceModule,
    SnapshotProductModule,
    CommonCostAllocationModule,
  ],
  providers: [
    IntegrationsResolver,
    IntegrationsService,
    CronicleJobConfigFactory,
    SubOrganizationService,
  ],
  exports: [IntegrationsService],
})
export class IntegrationsModule {}
