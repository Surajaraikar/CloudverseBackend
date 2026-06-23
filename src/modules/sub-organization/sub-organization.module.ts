import { CostDailyModule } from '@modules/cloud-cost/cost-daily/cost-daily.module'
import { Module } from '@nestjs/common'
import { SubOrganizationController } from './sub-organization.controller'
import { SubOrganizationService } from './sub-organization.service'
import { QueueModule } from '@modules/queue/queue.module'

@Module({
  imports: [CostDailyModule, QueueModule],
  providers: [SubOrganizationService],
  controllers: [SubOrganizationController],
})
export class SubOrganizationModule {}
