import { Module } from '@nestjs/common'
import { CostQuarterlyService } from './cost-quarterly.service'
import { GcpCostQuarterlyService } from './gcp/gcp.service'
import { AwsCostQuarterlyService } from './aws/aws.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    CostQuarterlyService,
    AwsCostQuarterlyService,
    GcpCostQuarterlyService,
  ],
  exports: [CostQuarterlyService],
})
export class CostQuarterlyModule {}
