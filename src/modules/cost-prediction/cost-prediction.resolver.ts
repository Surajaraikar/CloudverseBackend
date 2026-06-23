import { Query } from '@nestjs/graphql'

import { CostPredictionService } from './cost-prediction.service'
import { CostSumModel } from '../cloud-cost/base/dto/cost-sum.model'
import { CurrentUser } from '../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../common/interfaces/current-user.interface'
import { Injectable } from '@nestjs/common'

@Injectable()
export class CostPredictionResolver {
  constructor(private readonly costPredictionService: CostPredictionService) {}

  @Query(() => [CostSumModel], { name: 'sumCostPredictionCurrentMonth' })
  async getCurrentMonthPredictionByProvider(
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costPredictionService.getCurrentMonthPredictionByProvider(
      user.orgId,
    )
  }

  @Query(() => Boolean, { name: 'checkForecastAvailable' })
  async checkForecastAvailable(@CurrentUser() user: CurrentUserInterface) {
    return await this.costPredictionService.checkForecastAvailable(user.orgId)
  }
}
