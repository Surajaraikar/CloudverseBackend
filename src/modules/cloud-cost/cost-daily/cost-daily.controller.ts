import {
  Body,
  Controller,
  Post,
  Get,
  Query,
  ParseIntPipe,
} from '@nestjs/common'
import { CostDailyService } from './cost-daily.service'
import { SnapshotProductService } from '@modules/snapshot-product/snapshot-product.service'
import { SnapshotCommonServiceService } from '@modules/snapshot-common-service/snapshot-common-service.service'
import { SyncCsCostDailyDto } from './dto/sync-cost-manual.dto'

@Controller('cost-daily')
export class CostDailyController {
  constructor(
    private readonly costDailyService: CostDailyService,
    private readonly snapshotProductService: SnapshotProductService,
    private readonly snapshotCommonServicesService: SnapshotCommonServiceService,
  ) {}

  @Post('generate-average-cost')
  async calculateAverageCostByIntegrationWithARange(
    @Body()
    input: {
      startDate: Date
      endDate: Date
      integrationId: number
      orgId: number
    },
  ) {
    const { startDate, endDate, integrationId, orgId } = input
    return await this.costDailyService.calculateAverageCostByIntegrationWithARange(
      startDate ? new Date(startDate) : undefined,
      endDate ? new Date(endDate) : undefined,
      integrationId,
      orgId,
    )
  }

  @Post('sync-product-daily-cost')
  calculateAvgCostByProductId(
    @Body()
    input: {
      date: Date
      orgId: number
      productIds?: number[]
    },
  ) {
    const { date, orgId, productIds } = input
    return this.snapshotProductService.syncProductDailyCost(
      orgId,
      false,
      productIds,
      { from: date ? new Date(date) : undefined, to: new Date() },
    )
  }

  @Post('sync-common-services-daily-cost')
  syncCsDailyCost(
    @Body()
    input: SyncCsCostDailyDto,
  ) {
    const { fromDate, toDate, orgId, commonServicesIds } = input
    return this.snapshotCommonServicesService.syncCommonServiceDailyCost(
      orgId,
      false,
      commonServicesIds,
      { from: fromDate, to: toDate },
    )
  }

  @Post('sync-unallocated-daily-cost')
  syncUnallocatedDailyCost(
    @Body()
    input: SyncCsCostDailyDto,
  ) {
    const { fromDate, toDate, orgId } = input
    return this.snapshotCommonServicesService.createManyUnAllocatedCost(
      orgId,
      true,
      { from: fromDate, to: toDate },
    )
  }

  @Post('sync-common-services-by-services-daily-cost')
  syncCsByServicesDailyCost(
    @Body()
    input: SyncCsCostDailyDto,
  ) {
    const { fromDate, toDate, orgId, commonServicesIds } = input
    return this.snapshotCommonServicesService.syncServicesCommonServiceDailyCost(
      orgId,
      false,
      commonServicesIds,
      { from: fromDate, to: toDate },
    )
  }

  @Get('get-anomaly-for-product')
  async calculateProductAnomaly(
    @Query('orgId', ParseIntPipe) orgId: number,
    @Query('productId', ParseIntPipe) productId: number,
  ) {
    return await this.costDailyService.calculateProductAnomaly(orgId, productId)
  }

  @Post('sync-cost-daily-by-tenant')
  async sync(
    @Query('orgId', ParseIntPipe)
    orgId: number,
  ): Promise<void> {
    await this.costDailyService.calculateAverageCostByTenant(orgId)
  }
}
