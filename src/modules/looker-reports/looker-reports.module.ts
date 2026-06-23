import { HelperService } from '@modules/helper/helper.service'
import { QueueModule } from '@modules/queue/queue.module'
import { Module } from '@nestjs/common'
import { LookerReportsController } from './looker-reports.controller'
import { LookerReportsResolver } from './looker-reports.resolver'
import { LookerReportsService } from './looker-reports.service'

@Module({
  imports: [QueueModule],
  controllers: [LookerReportsController],
  providers: [LookerReportsResolver, LookerReportsService, HelperService],
})
export class LookerReportsModule {}
