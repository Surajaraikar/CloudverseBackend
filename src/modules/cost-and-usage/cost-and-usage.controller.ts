import { Query, Controller, Get, ParseIntPipe, UseGuards } from '@nestjs/common'
import DateUtil from '../../utils/date.util'
import { PlatformIAMUtils } from '@utils'
import { CurrentUser } from '@common/decorators/current-user.decorator'

import { CostAndUsageService } from './cost-and-usage.service'
import { FindManyLineItemQuery } from './dto/find-many-line-item-input'
import { ExternalAuthGuard } from '../../common/guards/external-auth.guard'
import NumberUtils from '../../utils/number.utils'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { UserUtils } from '../../utils/user.utils'

@Controller('cost-and-usage')
export class CostAndUsageController {
  constructor(private readonly costAndUsageService: CostAndUsageService) {}

  @Get('perspective-instances')
  async getInstanceByPerspectivePagination(
    @CurrentUser() user: CurrentUserInterface,
    @Query() input: FindManyLineItemQuery,
    @Query('orgId', ParseIntPipe) orgId: number,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    await UserUtils.validateUserBelongOrg(user, orgId)

    if (!from || !to) {
      const currentDate = DateUtil.getValidDate()
      input.period = {
        from: currentDate.startDate,
        to: currentDate.endDate,
      }
    } else {
      input.period = {
        from: DateUtil.stringToDate(from),
        to: DateUtil.stringToDate(to),
      }
    }
    return await this.costAndUsageService.getInstanceByPerspectivePagination(
      {
        ...input,
        perspectiveId: NumberUtils.parseInt(input.perspectiveId),
      },
      orgId,
    )
  }

  @Get('perspectives')
  async getPerspectiveList(@CurrentUser() user: CurrentUserInterface,@Query('orgId', ParseIntPipe) orgId: number) {
    await UserUtils.validateUserBelongOrg(user, orgId)
    return await PlatformIAMUtils.getActiveProducts(orgId)
  }
}
