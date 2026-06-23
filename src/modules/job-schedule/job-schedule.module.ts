import { Module } from '@nestjs/common'
import { JobScheduleService } from './job-schedule.service'
import { JobScheduleResolver } from './job-schedule.resolver'
import { TaggingModule } from '../data-mapping/tagging/tagging.module'

@Module({
  imports: [TaggingModule],
  providers: [JobScheduleResolver, JobScheduleService],
  exports: [JobScheduleService],
})
export class JobScheduleModule {}
