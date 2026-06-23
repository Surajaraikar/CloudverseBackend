import { UseGuards } from '@nestjs/common'
import { Args, Int, Mutation, Query, Resolver, Info } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { DismissRecommendationDto } from '@common/dtos/dismiss-recommendation.dto'
import { JobOutput } from '@common/dtos/job.ouput'
import { RecommendationCountByCategory } from '@common/dtos/recommendation-by-category.output'
import { RecommendationChart } from '@common/dtos/recommendation-chart.output'
import { RecommendationDashboard } from '@common/dtos/recommendation-dashboard.output'
import { RecommendationOverviewList } from '@common/dtos/recommendation-overview-list.output'
import {
  RecommendationSummary,
  RecommendationSummaryPaasIaas,
} from '@common/dtos/recommendation-summary.output'
import {
  RECOMMENDATION_CATEGORY_RESOURCE,
  RecommendationChartGranularityEnum,
} from '@common/enums/recommendation-types.enum'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { FindAllRecommendationsArgs } from './dto/find-all-recommendations.args'
import { RecommendationEntity } from './entity/recommendation.entity'
import { RecommendationsConnection } from './entity/recommendations-connection.entity'
import { RecommendationsService } from './recommendations.service'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { DescribeContainerNodeRecommendationsArgs } from './dto/find-all-container-node-recommendation.args'
import { RecommendationFilterByProviderInput } from './dto/recommendation-filter-by-provider.input'
import { PotentitalSavingSummary } from './dto/potential-saving-summary.output'
import { PotentitalSavingSummaryReport } from './dto/potential-saving-summary-report.output'
import { PotentitalSavingCategoryResource } from './dto/potential-saving-by-category.output'
import { RecommendationOverviewSummaryCard } from './dto/overview-summary-card'
import {
  RecommendationSummaryArgs,
  RecommendationSummaryIaasPaasArgs,
} from './dto/recommendation-summary.args'
import { RecommendationSortOrder } from '@common/enums/recommendation.enum'
import { GraphQLResolveInfo, SelectionNode } from 'graphql'

@Resolver()
export class RecommendationsResolver {
  constructor(
    private readonly recommendationsService: RecommendationsService,
  ) {}

  private collectFieldNames(
    selections: readonly SelectionNode[] | undefined,
    info: GraphQLResolveInfo,
    out: Set<string>,
  ) {
    if (!selections) return
    for (const selection of selections) {
      if (selection.kind === 'Field') {
        out.add(selection.name.value)
      } else if (selection.kind === 'InlineFragment') {
        this.collectFieldNames(selection.selectionSet?.selections, info, out)
      } else if (selection.kind === 'FragmentSpread') {
        const fragment = info.fragments?.[selection.name.value]
        this.collectFieldNames(fragment?.selectionSet?.selections, info, out)
      }
    }
  }

  @Permissions(ACTION.ADD, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobOutput)
  syncRecommendationByIntegrationId(
    @Args('integrationId', { type: () => Int, nullable: true })
    integrationId: number,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.recommendationsService.syncByIntegrationId(
      user.orgId,
      integrationId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => [RecommendationCountByCategory])
  async getRecommendationsByPriority(
    @CurrentUser() user: CurrentUserInterface,
    @Args('recommendationFilterByProviderInput')
    args: RecommendationFilterByProviderInput,
  ): Promise<RecommendationCountByCategory[]> {
    return this.recommendationsService.getRecommendationCountByPriority(
      user.orgId,
      args,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => [RecommendationCountByCategory])
  async getRecommendationsByType(
    @CurrentUser() user: CurrentUserInterface,
    @Args('provider', { type: () => CloudProvider, nullable: true })
    provider: CloudProvider,
    @Args('category', {
      type: () => RECOMMENDATION_CATEGORY_RESOURCE,
      nullable: true,
    })
    category: RECOMMENDATION_CATEGORY_RESOURCE,
    @Args('order', {
      type: () => RecommendationSortOrder,
      defaultValue: RecommendationSortOrder.HIGHEST_POTENTIAL_SAVINGS,
      nullable: true,
    })
    order: RecommendationSortOrder,
  ): Promise<RecommendationCountByCategory[]> {
    return this.recommendationsService.getRecommendationCountByType(
      user.orgId,
      provider,
      category,
      order,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => [RecommendationOverviewList])
  async getRecommendationsOverview(
    @CurrentUser() user: CurrentUserInterface,
    @Args('provider', { type: () => CloudProvider, nullable: true })
    provider: CloudProvider,
    @Args('productId', {
      type: () => Int,
      nullable: true,
    })
    productId: number,
  ): Promise<RecommendationOverviewList[]> {
    if (productId) {
      return this.recommendationsService.getProductRecommendationsOverview(
        user.orgId,
        productId,
      )
    } else {
      return this.recommendationsService.getRecommendationOverview(
        user.orgId,
        provider,
      )
    }
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => RecommendationSummary)
  async getRecommendationsSummary(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: RecommendationSummaryArgs,
  ): Promise<RecommendationSummary> {
    const { recommendationType, productId } = args || {}
    if (productId) {
      return this.recommendationsService.getPerspectiveRecommendationsSummary(
        user,
        args,
      )
    }

    return this.recommendationsService.getRecommendationsSummary(
      user.orgId,
      recommendationType,
    )
  }

  // @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => RecommendationSummaryPaasIaas)
  async getRecommendationsSummaryPaasIaas(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: RecommendationSummaryIaasPaasArgs,
  ): Promise<RecommendationSummaryPaasIaas> {
    const { type } = args
    return this.recommendationsService.getRecommendationsSummaryPaasIaas(
      user.orgId,
      type,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => RecommendationDashboard)
  async getRecommendationsDashboard(
    @CurrentUser() user: CurrentUserInterface,
    @Args('provider', { type: () => CloudProvider, nullable: true })
    provider: CloudProvider,
    @Args('maxTopRecommendations', { type: () => Int, nullable: true })
    maxTopRecommendations: number,
  ): Promise<RecommendationDashboard> {
    return this.recommendationsService.getRecommendationDashboard(
      user.orgId,
      provider,
      maxTopRecommendations,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => RecommendationEntity, { name: 'recommendation' })
  async findOne(
    @CurrentUser() user: CurrentUserInterface,
    @Args('id') id: number,
  ): Promise<RecommendationEntity> {
    return this.recommendationsService.findOne(user.orgId, id)
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => RecommendationsConnection, { name: 'recommendations' })
  async findAll(
    @CurrentUser() user: CurrentUserInterface,
    @Args() findAllRecommendationsArgs: FindAllRecommendationsArgs,
    @Info() info: GraphQLResolveInfo,
  ): Promise<IPaginatedType<RecommendationEntity>> {
    const requestedFields = new Set<string>()
    this.collectFieldNames(
      info.fieldNodes?.[0]?.selectionSet?.selections,
      info,
      requestedFields,
    )
    const includeCounts =
      requestedFields.has('pageInfo') || requestedFields.has('totalCount')
    const includeTotalSaving = requestedFields.has('totalSaving')

    return this.recommendationsService.findAll(
      user.orgId,
      findAllRecommendationsArgs,
      {
        includeCounts,
        includeTotalSaving,
      },
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobOutput, { name: 'dismissRecommendation' })
  async dismiss(
    @CurrentUser() user: CurrentUserInterface,
    @Args('DismissRecommendationInput')
    dismissRecommendationDto: DismissRecommendationDto,
  ): Promise<JobOutput> {
    return this.recommendationsService.dismissRecommendation(
      user.orgId,
      dismissRecommendationDto,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobOutput, { name: 'restoreDismissedRecommendation' })
  async restore(
    @CurrentUser() user: CurrentUserInterface,
    @Args('id')
    id: number,
  ): Promise<JobOutput> {
    return this.recommendationsService.restoreDismissedRecommendation(
      user.orgId,
      id,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobOutput, { name: 'retryErrorRecommendation' })
  async retry(
    @CurrentUser() user: CurrentUserInterface,
    @Args('id')
    id: number,
  ): Promise<JobOutput> {
    return this.recommendationsService.retryErrorRecommendation(user.orgId, id)
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => [RecommendationChart], { name: 'getRecommendationChart' })
  async getRecommendationChart(
    @CurrentUser() user: CurrentUserInterface,
    @Args('provider', { type: () => CloudProvider, nullable: true })
    provider: CloudProvider,
    @Args('granularity', { type: () => RecommendationChartGranularityEnum })
    granularity: RecommendationChartGranularityEnum,
    @Args('startDate', { type: () => Date || String, nullable: true })
    startDate: Date | string,
    @Args('endDate', { type: () => Date || String, nullable: true })
    endDate: Date | string,
  ): Promise<RecommendationChart[]> {
    return this.recommendationsService.getRecommendationChart(
      user.orgId,
      provider,
      granularity,
      startDate,
      endDate,
    )
  }

  // ------------------ Container's  recommendations ------------------------
  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => RecommendationsConnection, {
    name: 'describeContainerNodeRecommendations',
  })
  async containerNodeRecommendations(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: DescribeContainerNodeRecommendationsArgs,
  ): Promise<IPaginatedType<RecommendationEntity>> {
    return this.recommendationsService.describeContainerNodeRecommendations(
      user,
      args,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => PotentitalSavingSummary)
  async potentialSavingSummary(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PotentitalSavingSummary> {
    return this.recommendationsService.potentialSavingSummary(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Mutation(() => PotentitalSavingSummaryReport)
  async potentialSavingSummaryReport(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PotentitalSavingSummaryReport> {
    return this.recommendationsService.potentialSavingSummaryReport(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => [PotentitalSavingCategoryResource], {
    name: 'potentialSavingByCategory',
  })
  async potentialSavingByCategoryResource(
    @CurrentUser() user: CurrentUserInterface,
    @Args('provider', { type: () => CloudProvider, nullable: true })
    provider: CloudProvider,
  ): Promise<PotentitalSavingCategoryResource[]> {
    return this.recommendationsService.potentialSavingByCategoryResource(
      user.orgId,
      provider,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.RECOMMENDATION)
  @UseGuards(PermissionsGuard)
  @Query(() => RecommendationOverviewSummaryCard)
  async overviewSummaryCard(
    @CurrentUser() user: CurrentUserInterface,
    @Args('provider', { type: () => CloudProvider, nullable: true })
    provider: CloudProvider,
  ): Promise<RecommendationOverviewSummaryCard> {
    return this.recommendationsService.overviewSummaryCard(user.orgId, provider)
  }
}
