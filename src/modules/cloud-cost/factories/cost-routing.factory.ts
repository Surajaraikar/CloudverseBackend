import { Injectable, Logger } from '@nestjs/common'
import { CostDailyService } from '../cost-daily/cost-daily.service'
import { CloudCostInterface } from '../../../common/interfaces/cloud-cost.interface'
import { CostTypesEnum } from '../../../common/enums/cost-types.enum'
import { CostMonthlyService } from '../cost-monthly/cost-monthly.service'
import { CostWeeklyService } from '../cost-weekly/cost-weekly.service'
import { CostQuarterlyService } from '../cost-quarterly/cost-quarterly.service'
import { CostCommonService } from '../cost-common/cost-common.service'
import { CostBillingService } from '../cost-billing/cost-billing.service'

@Injectable()
export class CostRouting {
  constructor(
    private costDailyService: CostDailyService,
    private costWeeklyService: CostWeeklyService,
    private costMonthlyService: CostMonthlyService,
    private costQuarterlyService: CostQuarterlyService,
    private costCommonService: CostCommonService,
    private costBillingService: CostBillingService,
  ) {}

  private logger = new Logger(CostRouting.name)

  getCloudService(costType: string): CloudCostInterface<any> {
    this.logger.log(`CostType: ${costType}`)
    switch (costType) {
      case CostTypesEnum.COST_DAILY:
        return this.costDailyService
      case CostTypesEnum.COST_WEEKLY:
        return this.costWeeklyService
      case CostTypesEnum.COST_MONTHLY:
        return this.costMonthlyService
      case CostTypesEnum.COST_QUARTERLY:
        return this.costQuarterlyService
      case CostTypesEnum.COST_COMMON:
        return this.costCommonService
      case CostTypesEnum.COST_BILLING:
        return this.costBillingService
      default:
        this.logger.error(`Service ${costType} not found!`)
        return null
    }
  }
}
