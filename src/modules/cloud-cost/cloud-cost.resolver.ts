import {
  AggregateCostRangeTimeOutput,
  RMSEOutput,
} from './dto/aggregate-cost-range-time.output'
import {
  Args,
  Int,
  Mutation,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql'
import { CurrentUser } from '../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../common/interfaces/current-user.interface'
import { FindManyCostWeeklyArgs } from '../../@generated/prisma-nestjs-graphql/cost-weekly/find-many-cost-weekly.args'
import { FindManyCostMonthlyArgs } from '../../@generated/prisma-nestjs-graphql/cost-monthly/find-many-cost-monthly.args'
import { FindManyCostQuarterlyArgs } from '../../@generated/prisma-nestjs-graphql/cost-quarterly/find-many-cost-quarterly.args'
import { CostWeekly } from '../../@generated/prisma-nestjs-graphql/cost-weekly/cost-weekly.model'
import { CostMonthly } from '../../@generated/prisma-nestjs-graphql/cost-monthly/cost-monthly.model'
import { CostQuarterly } from '../../@generated/prisma-nestjs-graphql/cost-quarterly/cost-quarterly.model'
import { UseGuards } from '@nestjs/common'
import { ExternalAuthGuard } from '../../common/guards/external-auth.guard'
import { CostCurrentMonthByProviderInput } from './dto/cost-current-month-by-provider.input'
import { CostOvertimeModel } from './cost-monthly/dto/cost-overtime.model'
import { FindManyCloudResourcesDto } from '../cloud-resources/dto/find-many-cloud-resources.dto'
import { CostGranularityEnum } from '../../common/enums/cost-groupby.enum'
import { TotalCostModel } from './entities/total-cost.model'
import { ScopeFilterDto } from '../../common/dtos/scope-filter.dto'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '../../common/guards/permissions.guard'
import { Permissions } from '../../common/decorators/permissions.decorator'
import { PotentialSavingRangeTimeOutput } from './dto/potential-saving-range-time.output'
import { CloudCostEntity } from './entities/cloud-cost.entity'
import { PotentialSavingRangeTimeInput } from './dto/potential-saving-range-time.input'
import { ForecastRangeTimeOutput } from './dto/forecast-range-time.output'
import { TotalCostRangeTimeInput } from './dto/total-cost-range-time.input'
import { TotalCostRangeTimeOutput } from './dto/total-cost-range-time.output'
import { PotentialSavingCurrentMonthByProviderInput } from './dto/potential-saving-current-month-by-provider.input'
import { PotentialSavingCurrentMonthByProviderOutput } from './dto/potential-saving-current-month-by-provider.output'
import { AnnualPotentialSavingByProviderInput } from './dto/annual-potential-saving-by-provider.input'
import { AnnualPotentialSavingByProviderOutput } from './dto/annual-potential-saving-by-provider.output'
import { CostAnalyticSummaryInput } from './dto/cost-analytic-summary.dto'
import { CostAnalyticSummary } from './entities/cost-analytic-summary.entity'
import { CostAnalyticByIntegrationInput } from './dto/cost-analytic-by-integration.dto'
import { SpendByPeriodDto } from '@modules/product-mapping/entities/product-spend-over-time.entity'
import { CostAnalyticOvertimeInput } from './dto/cost-analytic-overtime.dto'
import { PaginatedCostAnalyticByIntegration } from './entities/paginated-cost-analytic-by-integration.entity'
import { AssetCostCardViewByIntegrationInput } from './dto/asset-cost-card-view-by-integration.dto'
import { AssetCostCardViewByIntegration } from './entities/asset-cost-card-view-by-integration.entity'
import { AssetCostByIntegration } from './entities/asset-cost-by-integration.entity'
import { AssetCostOvertimeByIntegration } from './entities/asset-cost-overtime-by-integration.entity'
import { AssetCostOvertimeByIntegrationInput } from './dto/asset-cost-overtime-by-integration.dto'
import { AnalyticAssetListByAccountInput } from './dto/analytic-asset-list-by-account'
import { PaginatedAnalyticAssetListByAccount } from './entities/paginated-analytic-asset-list-by-account.entity'
import { PrismaUtils } from '@utils'
import { CostAnalyticByPerspectiveArgs } from './dto/cost-analytic-by-perspective.dto'
import { PaginatedCostAnalyticByPerspective } from './entities/cost-analytic-by-perspective.entity'
import { CloudCostService } from './cloud-cost.service'
import { FindManyFinancialAllocationInput } from './dto/find-many-financial-allocation-input'
import { PaginatedFinancialAllocation } from './entities/financial-allocation.entity'
import { Frequency } from '@common/enums/frequency.enum'
import { SpendTrendEntity } from './entities/spend-trend.entity'
import { GetPotentialSavingEntity } from './entities/get-potential-saving.entity'
import { PerspectivesOverviewCardsEntity } from './entities/perspectives-overview-cards.entity'
import { AssetCostCardViewByServiceInput } from '@modules/cloud-cost/dto/asset-cost-card-view-by-service.dto'
import { SumCostDailyInput } from './dto/sum-cost-daily.input'
import { SumCostDailyOutput } from './dto/sum-cost-daily.output'

@Resolver(() => CloudCostEntity)
export class CloudCostResolver {
  constructor(private readonly cloudCostService: CloudCostService) {}

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [CostWeekly], { name: 'costWeeklyByResource' })
  async findCostWeekly(
    @Args() dto: FindManyCostWeeklyArgs,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.cloudCostService.findCostWeekly(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [CostMonthly], { name: 'costMonthlyByResource' })
  async findCostMonthly(
    @Args() dto: FindManyCostMonthlyArgs,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.cloudCostService.findCostMonthly(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [CostQuarterly], { name: 'costQuarterly' })
  async findCostQuarterly(
    @Args() dto: FindManyCostQuarterlyArgs,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.cloudCostService.findCostQuarterly(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => SumCostDailyOutput, {
    name: 'sumCostDailyDashboard',
  })
  async sumCostDailyDashboard(
    @Args('costCurrentMonthByProviderInput')
    dto: SumCostDailyInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.cloudCostService.getSumCostDaily(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => AggregateCostRangeTimeOutput, {
    name: 'costCurrentAndLastMonthByProvider',
  })
  async sumCostCurrentAndLastMonthByProvider(
    @Args('costCurrentMonthByProviderInput')
    dto: CostCurrentMonthByProviderInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.cloudCostService.getSumCostCurrentAndLastMonthByProvider(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => RMSEOutput, {
    name: 'rmse',
  })
  async getRMSE(@CurrentUser() user: CurrentUserInterface) {
    const value = this.cloudCostService.getRMSE(user.orgId)
    return { value }
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => CostAnalyticSummary)
  async costAnalyticSummary(
    @Args('input') input: CostAnalyticSummaryInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<CostAnalyticSummary> {
    return this.cloudCostService.getCostAnalyticSummary(user.orgId, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCostAnalyticByPerspective)
  async costAnalyticByPerspective(
    @Args() args: CostAnalyticByPerspectiveArgs,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PaginatedCostAnalyticByPerspective> {
    return this.cloudCostService.getCostAnalyticByPerspective(user.orgId, args)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [SpendByPeriodDto])
  async costAnalyticOvertime(
    @Args('input') input: CostAnalyticOvertimeInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SpendByPeriodDto[]> {
    return this.cloudCostService.getCostAnalyticOvertime(user.orgId, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCostAnalyticByIntegration)
  async costAnalyticByIntegration(
    @Args('input') input: CostAnalyticByIntegrationInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PaginatedCostAnalyticByIntegration> {
    return this.cloudCostService.getCostAnalyticByIntegration(user.orgId, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [AssetCostByIntegration])
  async assetCostByIntegration(
    @Args('input') input: AssetCostCardViewByIntegrationInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AssetCostByIntegration[]> {
    return this.cloudCostService.getAssetCostByIntegration(user.orgId, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [AssetCostCardViewByIntegration])
  async assetCostCardViewByIntegration(
    @Args('input') input: AssetCostCardViewByIntegrationInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AssetCostCardViewByIntegration[]> {
    return this.cloudCostService.getAssetCostCardViewByIntegration(
      user.orgId,
      input,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [AssetCostCardViewByIntegration])
  async assetCostCardViewByServices(
    @Args('input') input: AssetCostCardViewByServiceInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AssetCostCardViewByIntegration[]> {
    return this.cloudCostService.getAssetCostCardViewByServices(
      user.orgId,
      input,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [AssetCostCardViewByIntegration])
  async assetCostCardViewForSpecialServices(
    @Args('input') input: AssetCostCardViewByIntegrationInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AssetCostCardViewByIntegration[]> {
    return this.cloudCostService.getAssetCostCardViewForSpecialServices(
      user.orgId,
      input,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [AssetCostOvertimeByIntegration])
  async assetCostOvertimeByIntegration(
    @Args('input') input: AssetCostOvertimeByIntegrationInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AssetCostOvertimeByIntegration[]> {
    return this.cloudCostService.getAssetCostOvertimeByIntegration(
      user.orgId,
      input,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => [CostOvertimeModel], { name: 'costOvertime' })
  async costOverTime(
    @Args() dto: FindManyCloudResourcesDto,
    @Args('granularity') granularity: CostGranularityEnum,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.cloudCostService.getCostOverTimeV2(
      user.orgId,
      granularity,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => TotalCostModel)
  async totalCostByCurrentPeriod(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('frequency', { type: () => String }) frequency: string,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    const rangeTime = PrismaUtils.buildCostDailyFilter(frequency)
    return await this.cloudCostService.getTotalCostByPeriod(
      user.orgId,
      filters,
      frequency,
      rangeTime,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => TotalCostModel)
  async totalCostByLastPeriod(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('frequency', { type: () => String }) frequency: string,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.cloudCostService.getTotalCostByLastPeriod(
      user.orgId,
      filters,
      frequency,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => SpendTrendEntity)
  async costTimelineByPeriod(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('frequency', { type: () => Frequency }) frequency: Frequency,
    @Args('fromDate', { type: () => Date }) fromDate: Date,
    @Args('toDate', { type: () => Date }) toDate: Date,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    const period = { from: fromDate, to: toDate }
    return await this.cloudCostService.costTimelineByPeriod(
      user.orgId,
      filters,
      period,
      frequency,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => TotalCostModel)
  async totalCostByPeriod(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('frequency', { type: () => String }) frequency: string,
    @Args('date', { type: () => Date }) date: Date,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    const rangeTime = PrismaUtils.buildCostDailyFilter(frequency, date)
    return await this.cloudCostService.getTotalCostByPeriod(
      user.orgId,
      filters,
      frequency,
      rangeTime,
    )
  }

  // bot
  @Query(() => TotalCostModel)
  @UseGuards(ExternalAuthGuard)
  async totalCostByCurrentPeriodExternal(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('orgId', { type: () => Int }) orgId: number,
    @Args('frequency', { type: () => String }) frequency: string,
  ) {
    const rangeTime = PrismaUtils.buildCostDailyFilter(frequency)
    return await this.cloudCostService.getTotalCostByPeriod(
      orgId,
      filters,
      frequency,
      rangeTime,
    )
  }

  // bot
  @Query(() => TotalCostModel)
  @UseGuards(ExternalAuthGuard)
  async totalCostByPeriodExternal(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('orgId', { type: () => Int }) orgId: number,
    @Args('frequency', { type: () => String }) frequency: string,
    @Args('date', { type: () => Date }) date: Date,
  ) {
    const rangeTime = PrismaUtils.buildCostDailyFilter(frequency, date)
    return await this.cloudCostService.getTotalCostByPeriod(
      orgId,
      filters,
      frequency,
      rangeTime,
    )
  }

  @Query(() => TotalCostModel)
  @UseGuards(ExternalAuthGuard)
  async totalCostByLastPeriodExternal(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('orgId', { type: () => Int }) orgId: number,
    @Args('frequency', { type: () => String }) frequency: string,
  ) {
    return await this.cloudCostService.getTotalCostByLastPeriod(
      orgId,
      filters,
      frequency,
    )
  }

  // trigger
  @Mutation(() => Boolean)
  @UseGuards(ExternalAuthGuard)
  async triggerHistoricalAWSCost(
    @Args('orgId', { type: () => Int, nullable: true }) orgId: number,
  ) {
    return await this.cloudCostService.triggerHistoricalAWSCost(orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @Query(() => CloudCostEntity)
  cloudCostOverView() {
    return {}
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => PotentialSavingCurrentMonthByProviderOutput)
  async potentialSavingCurrentMonthByProvider(
    @Args('potentialSavingCurrentMonthByProviderInput')
    dto: PotentialSavingCurrentMonthByProviderInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudCostService.getPotentialSavingCurrentMonthByProvider(
      user.orgId,
      dto,
    )
  }

  // TODO: implement later
  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => ForecastRangeTimeOutput)
  async forecast() {
    return {}
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => [TotalCostRangeTimeOutput])
  async totalCostByRangeTime(
    @Args('totalCostRangeTimeInput')
    dto: TotalCostRangeTimeInput,
    @Args('granularity') granularity: CostGranularityEnum,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudCostService.getTotalCostByRangeTime(
      user.orgId,
      dto,
      granularity,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => [PotentialSavingRangeTimeOutput])
  async potentialSavingByRangeTime(
    @Args('potentialSavingRangeTimeInput')
    dto: PotentialSavingRangeTimeInput,
    @Args('granularity') granularity: CostGranularityEnum,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudCostService.getPotentialSavingByRangeTime(
      user.orgId,
      dto,
      granularity,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => AnnualPotentialSavingByProviderOutput)
  async annualPotentialSavingByProvider(
    @Args('annualPotentialSavingByProviderInput')
    dto: AnnualPotentialSavingByProviderInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudCostService.getAnnualPotentialSavingByProvider(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedAnalyticAssetListByAccount)
  async assetListAnalyticByAccount(
    @Args('input') input: AnalyticAssetListByAccountInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PaginatedAnalyticAssetListByAccount> {
    return this.cloudCostService.getAssetListAnalyticByAccount(
      user.orgId,
      input,
    )
  }

  /**
   * Retrieves financial allocations for a given perspective id.
   *
   * @param {FindManyFinancialAllocationInput} dto - The DTO containing the data to retrieve financial allocations.
   * @return {Promise<PaginatedFinancialAllocation>} Returns a Promise containing the financial allocations.
   */
  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @Query(() => PaginatedFinancialAllocation, {
    name: 'listFinancialAllocations',
  })
  async listFinancialAllocations(
    @Args('listFinancialAllocationInput')
    dto: FindManyFinancialAllocationInput,
  ): Promise<PaginatedFinancialAllocation> {
    return this.cloudCostService.listFinancialAllocations(dto)
  }

  /**
   * Retrieves perspective overview cards cost numbers for a given user info.
   *
   * @return {Promise<PerspectivesOverviewCardsEntity>} Returns a Promise containing the perspective overview cards (4 cards).
   */
  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PerspectivesOverviewCardsEntity, {
    name: 'getPerspectivesOverviewCards',
  })
  async getPerspectivesOverviewCards(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PerspectivesOverviewCardsEntity> {
    return this.cloudCostService.getPerspectivesOverviewCards(user.orgId)
  }

  /**
   * Retrieves potential saving for a given org id.
   *
   * @return {Promise<GetPotentialSavingEntity>} Returns a Promise containing the potential saving.
   */
  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [GetPotentialSavingEntity], {
    name: 'getPotentialSaving',
  })
  async getPotentialSaving(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<GetPotentialSavingEntity[]> {
    return this.cloudCostService.getPotentialSaving(user.orgId)
  }

  // TODO:
  // @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  // @UseGuards(PermissionsGuard)
  // @Query(() => GraphQLJSON)
  // describeTheAverageCost(
  //   @CurrentUser() user: CurrentUserInterface,
  //   @Args() describeTheAverageCostArgs: DescribeTheAverageCostArgs,
  // ) {
  //   return this.cloudCostService.describeTheAverageCost()
  // }
}
