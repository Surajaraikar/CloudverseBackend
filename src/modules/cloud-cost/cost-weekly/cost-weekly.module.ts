import { Module } from '@nestjs/common'
import { CostWeeklyService } from './cost-weekly.service'
import { CostWeeklyResolver } from './cost-weekly.resolver'
import { AwsCostWeeklyService } from './aws/aws.service'
import { GcpCostWeeklyService } from './gcp/gcp.service'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    CostWeeklyResolver,
    CostWeeklyService,
    AwsCostWeeklyService,
    GcpCostWeeklyService,
  ],
  exports: [CostWeeklyService],
})
export class CostWeeklyModule {}
