import {
  Module,
  NestModule,
  RequestMethod,
  MiddlewareConsumer,
} from '@nestjs/common'

import { QueueModule } from '@modules/queue/queue.module'
import { JobScheduleModule } from '@modules/job-schedule/job-schedule.module'
import { CostDailyModule } from '@modules/cloud-cost/cost-daily/cost-daily.module'
import { CloudResourcesModule } from '@modules/cloud-resources/cloud-resources.module'
import { SnapshotResourceModule } from '@modules/snapshot-resource/snapshot-resource.module'
import { ReportMailingService } from '@modules/report/services/report-mailing.service'
import { ReportCsvGeneratorService } from '@modules/report/services/report-csv.service'
import { ReportOverviewResolver } from '@modules/report/graphql-resolvers/report-overview.resolver'
import { HelperService } from '../helper/helper.service'
import { ReportService } from './services/report.service'
import { CostReportService } from './services/cost-report.service'
import { ReportInstanceService } from './services/report-instance.service'
import { ReportDefinitionService } from './services/report-definition.service'
import { ReportJobSchedulerService } from './services/report-job-scheduler.service'
import { ReportInstanceResolver } from './graphql-resolvers/report-instance.resolver'
import { ReportDefinitionResolver } from './graphql-resolvers/report-definition.resolver'
import { ReportScheduleJobController } from './controllers/report-schedule-job.controller'
import { ValidateScheduleReportMiddleware } from './middlewares/rest/validate-schedule-report.middleware'
import { ProductMappingModule } from '@modules/product-mapping/product-mapping.module'

@Module({
  providers: [
    HelperService,
    ReportService,
    ReportDefinitionService,
    ReportInstanceService,
    CostReportService,
    ReportMailingService,
    ReportCsvGeneratorService,
    ReportJobSchedulerService,
    ReportInstanceResolver,
    ReportOverviewResolver,
    ReportDefinitionResolver,
  ],
  imports: [
    ProductMappingModule,
    QueueModule,
    JobScheduleModule,
    CostDailyModule,
    CloudResourcesModule,
    SnapshotResourceModule,
  ],
  exports: [ReportService],
  controllers: [ReportScheduleJobController],
})
export class ReportModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ValidateScheduleReportMiddleware).forRoutes({
      path: '/report-framework/report',
      method: RequestMethod.POST,
    })
  }
}
