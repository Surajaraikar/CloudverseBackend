import { join } from 'node:path'
import { GraphQLModule } from '@nestjs/graphql'
import { ScheduleModule } from '@nestjs/schedule'
import { Logger, Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo'
import { ApolloServerPluginLandingPageLocalDefault } from 'apollo-server-core'
import { ValidationError } from 'class-validator'
import { UserInputError } from 'apollo-server-express'
import { AppService } from './app.service'
import { AppController } from './app.controller'
import config from '@configs/configuration'
import { TagModule } from '@modules/tag/tag.module'
import { QueueModule } from '@modules/queue/queue.module'
import { PrismaModule } from '@modules/prisma/prisma.module'
import { HelperModule } from '@modules/helper/helper.module'
import { JobInfoModule } from '@modules/job-info/job-info.module'
import { CloudAuthModule } from '@modules/cloud-auth/cloud-auth.module'
import { CloudCostModule } from '@modules/cloud-cost/cloud-cost.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { TagMappingModule } from '@modules/tag-mapping/tag-mapping.module'
import { DataFilterModule } from '@modules/data-filter/data-filter.module'
import { DataMappingModule } from '@modules/data-mapping/data-mapping.module'
import { JobScheduleModule } from '@modules/job-schedule/job-schedule.module'
import { ZonesModule } from '@modules/cloud-resources/ce/zones/zones.module'
import { IntegrationsModule } from '@modules/integrations/integrations.module'
import { ResourceTypeModule } from '@modules/resource-type/resource-type.module'
import { RegionsModule } from '@modules/cloud-resources/ce/regions/regions.module'
import { RegionMappingModule } from '@modules/region-mapping/region-mapping.module'
import { CloudResourcesModule } from '@modules/cloud-resources/cloud-resources.module'
import { ProductMappingModule } from '@modules/product-mapping/product-mapping.module'
import { RecommendationsModule } from '@modules/recommendations/recommendations.module'
import { ServiceAccountsModule } from '@modules/service-accounts/service-accounts.module'
import { InstancesModule } from '@modules/cloud-resources/ce/instances/instances.module'
import { ResourceMetricsModule } from '@modules/resource-metrics/resource-metrics.module'
import { CommonServiceMappingModule } from '@modules/common-service-mapping/common-service-mapping.module'
import { LoggingPlugin } from '@common/plugins/logging.plugin'
import { LoggerModule } from '@modules/logger/logger.module'
import { ThresholdSettingTenantModule } from '@modules/threshold-setting-tenant/threshold-setting-tenant.module'
import { CustomRecommendationGenerationModule } from '@modules/custom-recommendation-generation/custom-recommendation-generation.module'
import { ThresholdObservationModule } from '@modules/custom-recommendations/threshold-observation/threshold-observation.module'
import { SystemModule } from '@modules/system/system.module'
import { OrganizationTagConditionModule } from '@modules/organization-tag-condition/organization-tag-condition.module'
import { TagManagementModule } from '@modules/tag-management/tag-management.module'
import { ReportModule } from '@modules/report/report.module'
import { SavingsPlanModule } from '@modules/savings-plan/savings-plan.module'
import { ReservationModule } from '@modules/reservation/reservation.module'
import { SavingsAllocationModule } from '@modules/savings-allocation/savings-allocation.module'
import { CreditAllocationModule } from '@modules/credit-allocation/credit-allocation.module'
import { RedlockModule } from '@modules/redlock/redlock.module'
import { CommonCostAllocationModule } from '@modules/financial-management/common-cost-allocation/common-cost-allocation.module'
import { LookerReportsModule } from '@modules/looker-reports/looker-reports.module'
import { AwsServicesReportModule } from '@modules/aws-services-report/aws-services-report.module'
import { PersistentVolumesModule } from '@modules/cloud-resources/container/persistent-volumes/persistent-volumes.module'
import { DataWarehouseModule } from '@modules/data-warehouse/data-warehouse.module'
import { CostAndUsageModule } from '@modules/cost-and-usage/cost-and-usage.module'
import { AwsBillingReportModule } from '@modules/aws-billing-report/aws-billing-report.module'
import { SkuAnalysisModule } from '@modules/sku-analysis/sku-analysis.module'
import { SubOrganizationModule } from '@modules/sub-organization/sub-organization.module'
import { ExchangeRateModule } from './modules/exchange-rate/exchange-rate.module'
import { DynamicPerspectiveModule } from '@modules/dynamic-perspective/dynamic-perspective.module'
import { ClickHouseModule } from '@modules/clickhouse/clickhouse.module'
import { EventsModule } from '@modules/events/events.module'
import { ChargebackModule } from '@modules/chargeback/chargeback.module'

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      debug: false,
      playground: false,
      plugins: [
        ApolloServerPluginLandingPageLocalDefault(),
        new LoggingPlugin(),
      ],
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      formatError: (error: any) => {
        Logger.error(error)

        let requestId = error.requestId
        let message = error.message
        let statusCode =
          error.extensions?.code ||
          (error.extensions?.exception instanceof ValidationError
            ? error.extensions?.exception['status']
            : error.extensions?.exception['_statusCode'])

        if (error instanceof UserInputError) {
          statusCode = 400
          message = error.message || 'BAD USER INPUT'
        }

        if (error.extensions?.exception) {
          const exception = error.extensions.exception
          requestId = exception.requestId
          statusCode = exception.statusCode || exception._statusCode
          message =
            exception.message || error.message || 'INTERNAL SERVER ERROR'
        }

        return {
          requestId: requestId,
          message: message,
          statusCode: statusCode,
          timestamp: new Date().toISOString(),
        }
      },
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
      expandVariables: true,
    }),
    ScheduleModule.forRoot(),
    IntegrationsModule,
    ServiceAccountsModule,
    RegionsModule,
    ZonesModule,
    InstancesModule,
    JobInfoModule,
    CloudResourcesModule,
    ResourceTypeModule,
    CloudCostModule,
    RegionMappingModule,
    DataMappingModule,
    JobScheduleModule,
    TagModule,
    RedisCacheModule,
    TagMappingModule,
    HelperModule,
    CloudAuthModule,
    DataFilterModule,
    QueueModule,
    ProductMappingModule,
    PrismaModule,
    RecommendationsModule,
    ResourceMetricsModule,
    LoggerModule,
    ThresholdSettingTenantModule,
    CustomRecommendationGenerationModule,
    ThresholdObservationModule,
    SystemModule,
    OrganizationTagConditionModule,
    TagManagementModule,
    CommonServiceMappingModule,
    ReportModule,
    SavingsPlanModule,
    ReservationModule,
    SavingsAllocationModule,
    CreditAllocationModule,
    RedlockModule,
    CommonCostAllocationModule,
    LookerReportsModule,
    AwsServicesReportModule,
    PersistentVolumesModule,
    DataWarehouseModule,
    CostAndUsageModule,
    AwsBillingReportModule,
    SkuAnalysisModule,
    SubOrganizationModule,
    ExchangeRateModule,
    DynamicPerspectiveModule,
    ClickHouseModule,
    EventsModule,
    ChargebackModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
