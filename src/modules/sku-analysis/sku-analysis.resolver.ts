import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Args, Query, ResolveField, Resolver } from '@nestjs/graphql'
import {
  SkuAwsEc2DetailsDto,
  SkuAwsRdsDetailsDto,
  SkuAzureVmDetailsDto,
  SkuGcpComputeDetailsDto,
} from './dto/sku-analysis-details.dto'
import { SkuAnalysisOverviewDto } from './dto/sku-analysis-overview.dto'
import {
  SkuAwsEc2ComparePricesByRegionDto,
  SkuAwsRdsComparePricesByRegionDto,
  SkuAzureVmComparePricesByRegionDto,
  SkuGcpComputeComparePricesByRegionDto,
} from './dto/sku-compare-prices-by-region.dto'
import {
  SkuAwsEc2CompareSavingsOptionsDto,
  SkuAwsRdsCompareSavingsOptionsDto,
  SkuAzureVmCompareSavingsOptionsDto,
  SkuGcpComputeCompareSavingsOptionsDto,
} from './dto/sku-compare-savings-options.dto'
import {
  SkuAwsEc2FindBetterAlternativesDto,
  SkuAzureVmFindBetterAlternativesDto,
  SkuGcpComputeFindBetterAlternativesDto,
} from './dto/sku-find-better-alternatives.dto'
import {
  SkuAwsEc2PlatformChangesDto,
  SkuAwsRdsPlatformChangesDto,
  SkuAzureVmPlatformChangesDto,
  SkuGcpComputePlatformChangesDto,
} from './dto/sku-platform-changes.dto'
import {
  SkuAwsEc2ProviderChangesDto,
  SkuAwsRdsProviderChangesDto,
  SkuAzureVmProviderChangesDto,
  SkuGcpComputeProviderChangesDto,
} from './dto/sku-provider-changes.dto'
import {
  SkuAwsEc2RegionChangesDto,
  SkuAwsRdsRegionChangesDto,
  SkuAzureVmRegionChangesDto,
  SkuGcpComputeRegionChangesDto,
} from './dto/sku-region-changes.dto'
import { SkuExplorerDto } from './dto/sku-explorer.dto'
import {
  SkuAwsEc2Details,
  SkuAwsRdsDetails,
  SkuAzureVmDetails,
  SkuGcpComputeDetails,
} from './entities/sku-analysis.details.entity'
import { SkuAnalysisOverview } from './entities/sku-analysis.entity'
import {
  SkuAwsEc2ComparePricesByRegion,
  SkuAwsRdsComparePricesByRegion,
  SkuAzureVmComparePricesByRegion,
  SkuGcpComputeComparePricesByRegion,
} from './entities/sku-compare-prices-by-region.entity'
import { SkuCompareSavingsOptions } from './entities/sku-compare-savings-options.entity'
import {
  SkuAwsEc2FindBetterAlternatives,
  SkuAzureVmFindBetterAlternatives,
  SkuGcpComputeFindBetterAlternatives,
} from './entities/sku-find-better-alternatives.entity'
import { SkuPlatformChanges } from './entities/sku-platform-changes.entity'
import { SkuProviderChanges } from './entities/sku-provider-changes.entity'
import { SkuRegionChanges } from './entities/sku-region-changes.entity'
import {
  SkuExplorerEntityUnion,
  SkuExplorer,
} from './entities/sku-explorer.entity'
import { SkuAnalysisService } from './sku-analysis.service'
import { SkuRecommendationCardsDto } from './dto/sku-recommendation-cards.dto'
import { SkuRecommendationCards } from './entities/sku-recommendation-cards.entity'
import { SkuRecommendationsListResponse } from './entities/sku-recommendations-list.entity'
import { GetSkuRecommendationsListDto } from './dto/get-sku-recommendations-list.dto'

@Resolver('SkuAnalysis')
export class SkuAnalysisResolver {
  constructor(private readonly skuAnalysisService: SkuAnalysisService) {}

  @Query(() => SkuRecommendationsListResponse)
  async skuRecommendationsList(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: GetSkuRecommendationsListDto,
  ): Promise<SkuRecommendationsListResponse> {
    return this.skuAnalysisService.getSkuRecommendationsList(user, dto)
  }

  @Query(() => SkuAnalysisOverview)
  async skuAnalysisOverview(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: SkuAnalysisOverviewDto,
  ): Promise<SkuAnalysisOverview> {
    return this.skuAnalysisService.getSkuAnalysisOverview(user, dto)
  }

  // SKU Analysis - Explorer
  @Query(() => SkuExplorer)
  async skuExplorer(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: SkuExplorerDto,
  ): Promise<SkuExplorer> {
    return this.skuAnalysisService.getSkuExplorer(user.orgId, dto)
  }

  // SKU Analysis - Region Changes
  @Query(() => SkuRegionChanges)
  async skuAzureVmRegionChanges(
    @Args() dto: SkuAzureVmRegionChangesDto,
  ): Promise<SkuRegionChanges> {
    return this.skuAnalysisService.getSkuAzureVmRegionChanges(dto)
  }

  @Query(() => SkuRegionChanges)
  async skuAwsEc2RegionChanges(
    @Args() dto: SkuAwsEc2RegionChangesDto,
  ): Promise<SkuRegionChanges> {
    return this.skuAnalysisService.getSkuAwsEc2RegionChanges(dto)
  }

  @Query(() => SkuRegionChanges)
  async skuGcpComputeRegionChanges(
    @Args() dto: SkuGcpComputeRegionChangesDto,
  ): Promise<SkuRegionChanges> {
    return this.skuAnalysisService.getSkuGcpComputeRegionChanges(dto)
  }

  @Query(() => SkuRegionChanges)
  async skuAwsRdsRegionChanges(
    @Args() dto: SkuAwsRdsRegionChangesDto,
  ): Promise<SkuRegionChanges> {
    return this.skuAnalysisService.getSkuAwsRdsRegionChanges(dto)
  }

  // SKU Analysis - Platform Changes
  @Query(() => SkuPlatformChanges)
  async skuAzureVmPlatformChanges(
    @Args() dto: SkuAzureVmPlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    return this.skuAnalysisService.getSkuAzureVmPlatformChanges(dto)
  }

  @Query(() => SkuPlatformChanges)
  async skuAwsEc2PlatformChanges(
    @Args() dto: SkuAwsEc2PlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    return this.skuAnalysisService.getSkuAwsEc2PlatformChanges(dto)
  }

  @Query(() => SkuPlatformChanges)
  async skuGcpComputePlatformChanges(
    @Args() dto: SkuGcpComputePlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    return this.skuAnalysisService.getSkuGcpComputePlatformChanges(dto)
  }

  @Query(() => SkuPlatformChanges)
  async skuAwsRdsPlatformChanges(
    @Args() dto: SkuAwsRdsPlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    return this.skuAnalysisService.getSkuAwsRdsPlatformChanges(dto)
  }

  // SKU Analysis - Provider Changes
  @Query(() => SkuProviderChanges)
  async skuAzureVmProviderChanges(
    @Args() dto: SkuAzureVmProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    return this.skuAnalysisService.getSkuAzureVmProviderChanges(dto)
  }

  @Query(() => SkuProviderChanges)
  async skuAwsEc2ProviderChanges(
    @Args() dto: SkuAwsEc2ProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    return this.skuAnalysisService.getSkuAwsEc2ProviderChanges(dto)
  }

  @Query(() => SkuProviderChanges)
  async skuGcpComputeProviderChanges(
    @Args() dto: SkuGcpComputeProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    return this.skuAnalysisService.getSkuGcpComputeProviderChanges(dto)
  }

  @Query(() => SkuProviderChanges)
  async skuAwsRdsProviderChanges(
    @Args() dto: SkuAwsRdsProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    return this.skuAnalysisService.getSkuAwsRdsProviderChanges(dto)
  }

  // SKU Analysis - Compare Savings Options
  @Query(() => SkuCompareSavingsOptions)
  async skuAzureVmCompareSavingsOptions(
    @Args() dto: SkuAzureVmCompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    return this.skuAnalysisService.getSkuAzureVmCompareSavingsOptions(dto)
  }

  @Query(() => SkuCompareSavingsOptions)
  async skuAwsEc2CompareSavingsOptions(
    @Args() dto: SkuAwsEc2CompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    return this.skuAnalysisService.getSkuAwsEc2CompareSavingsOptions(dto)
  }

  @Query(() => SkuCompareSavingsOptions)
  async skuGcpComputeCompareSavingsOptions(
    @Args() dto: SkuGcpComputeCompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    return this.skuAnalysisService.getSkuGcpComputeCompareSavingsOptions(dto)
  }

  @Query(() => SkuCompareSavingsOptions)
  async skuAwsRdsCompareSavingsOptions(
    @Args() dto: SkuAwsRdsCompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    return this.skuAnalysisService.getSkuAwsRdsCompareSavingsOptions(dto)
  }

  // SKU Analysis - Compare Prices By Region
  @Query(() => SkuAzureVmComparePricesByRegion)
  async skuAzureVmComparePricesByRegion(
    @Args() dto: SkuAzureVmComparePricesByRegionDto,
  ): Promise<SkuAzureVmComparePricesByRegion> {
    return this.skuAnalysisService.getSkuAzureVmComparePricesByRegion(dto)
  }

  @Query(() => SkuAwsEc2ComparePricesByRegion)
  async skuAwsEc2ComparePricesByRegion(
    @Args() dto: SkuAwsEc2ComparePricesByRegionDto,
  ): Promise<SkuAwsEc2ComparePricesByRegion> {
    return this.skuAnalysisService.getSkuAwsEc2ComparePricesByRegion(dto)
  }

  @Query(() => SkuGcpComputeComparePricesByRegion)
  async skuGcpComputeComparePricesByRegion(
    @Args() dto: SkuGcpComputeComparePricesByRegionDto,
  ): Promise<SkuGcpComputeComparePricesByRegion> {
    return this.skuAnalysisService.getSkuGcpComputeComparePricesByRegion(dto)
  }

  @Query(() => SkuAwsRdsComparePricesByRegion)
  async skuAwsRdsComparePricesByRegion(
    @Args() dto: SkuAwsRdsComparePricesByRegionDto,
  ): Promise<SkuAwsRdsComparePricesByRegion> {
    return this.skuAnalysisService.getSkuAwsRdsComparePricesByRegion(dto)
  }

  // SKU Analysis - Find Better Alternatives
  @Query(() => SkuAzureVmFindBetterAlternatives)
  async skuAzureVmFindBetterAlternatives(
    @Args() dto: SkuAzureVmFindBetterAlternativesDto,
  ): Promise<SkuAzureVmFindBetterAlternatives> {
    return this.skuAnalysisService.findBetterSkuAzureVmAlternatives(dto)
  }

  @Query(() => SkuAwsEc2FindBetterAlternatives)
  async skuAwsEc2FindBetterAlternatives(
    @Args() dto: SkuAwsEc2FindBetterAlternativesDto,
  ): Promise<SkuAwsEc2FindBetterAlternatives> {
    return this.skuAnalysisService.findBetterSkuAwsEc2Alternatives(dto)
  }

  @Query(() => SkuGcpComputeFindBetterAlternatives)
  async skuGcpComputeFindBetterAlternatives(
    @Args() dto: SkuGcpComputeFindBetterAlternativesDto,
  ): Promise<SkuGcpComputeFindBetterAlternatives> {
    return this.skuAnalysisService.findBetterSkuGcpComputeAlternatives(dto)
  }

  // SKU Analysis - Details
  @Query(() => SkuAzureVmDetails)
  async skuAzureVmDetails(
    @Args() dto: SkuAzureVmDetailsDto,
  ): Promise<SkuAzureVmDetails> {
    return this.skuAnalysisService.getSkuAzureVmDetails(dto)
  }

  @Query(() => SkuAwsEc2Details)
  async skuAwsEc2Details(
    @Args() dto: SkuAwsEc2DetailsDto,
  ): Promise<SkuAwsEc2Details> {
    return this.skuAnalysisService.getSkuAwsEc2Details(dto)
  }

  @Query(() => SkuAwsRdsDetails)
  async skuAwsRdsDetails(
    @Args() dto: SkuAwsRdsDetailsDto,
  ): Promise<SkuAwsRdsDetails> {
    return this.skuAnalysisService.getSkuAwsRdsDetails(dto)
  }

  @Query(() => SkuGcpComputeDetails)
  async skuGcpComputeDetails(
    @Args() dto: SkuGcpComputeDetailsDto,
  ): Promise<SkuGcpComputeDetails> {
    return this.skuAnalysisService.getSkuGcpComputeDetails(dto)
  }

  @Query(() => SkuRecommendationCards)
  async skuRecommendationCards(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: SkuRecommendationCardsDto,
  ): Promise<SkuRecommendationCards> {
    return this.skuAnalysisService.getSkuRecommendationCards(user, dto)
  }
}

@Resolver(() => SkuExplorerEntityUnion)
export class SkuExplorerUnionResolver {
  @ResolveField()
  __resolveType(value) {
    if (value.provider === CloudProvider.AWS && value.serviceType === 'EC2')
      return 'AwsEc2PricingEntity'
    if (value.provider === CloudProvider.AWS && value.serviceType === 'RDS')
      return 'AwsRdsPricingEntity'
    if (value.provider === CloudProvider.AZURE && value.serviceType === 'VM')
      return 'AzureVmPricingEntity'
    if (value.provider === CloudProvider.GCP && value.serviceType === 'COMPUTE')
      return 'GcpComputePricingEntity'
    return null
  }
}
