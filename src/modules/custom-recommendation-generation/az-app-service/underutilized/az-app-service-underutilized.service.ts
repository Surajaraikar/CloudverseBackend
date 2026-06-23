import { Injectable, Logger, Inject, forwardRef } from '@nestjs/common';
import { ResourceData } from '@prisma/client';
import { THRESHOLD_CATEGORY_IDS } from '@common/constants/data-threshold-seed.constant';
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum';
import { RecommendationPriority } from '../../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum';
import { PrismaService } from '@modules/prisma/prisma.service';
import { AzAppService, RecommendationConfig } from '../az-app-service.service';
import moment from 'moment';

const DEFAULT_UNDERUTILIZED_PRIORITY = RecommendationPriority.MEDIUM;
const DEFAULT_PERIOD = 90;
const DEFAULT_POTENTIAL_SAVING_PERIOD = 30;
const BATCH_SIZE = 15; // Similar to purchase planning due to pricing queries

// One-step downgrade mapping for Azure App Service plans
const ONE_STEP_DOWNGRADES = {
  'IDHv2': 'I6v2',
  'I6v2': 'I5mv2',
  'I5mv2': 'I5v2',
  'I5v2': 'I4mv2',
  'I4mv2': 'I4v2',
  'I4v2': 'I3mv2',
  'I3mv2': 'I3v2',
  'I3v2': 'I2mv2',
  'I2mv2': 'I2v2',
  'I2v2': 'I1mv2',
  'I1mv2': 'I1v2',
  'I1v2': 'I14',
  'I14': 'I13',
  'I13': 'I12',
  'I12': 'I3',
  'I3': 'I2',
  'I2': 'I1',
  'I1': 'P5mv4',
  'P5mv4': 'P4mv4',
  'P4mv4': 'P3mv4',
  'P3mv4': 'P2mv4',
  'P2mv4': 'P1mv4',
  'P1mv4': 'P0v4',
  'P0v4': 'P3v4',
  'P3v4': 'P2v4',
  'P2v4': 'P1v4',
  'P1v4': 'P5mv3',
  'P5mv3': 'P4mv3',
  'P4mv3': 'P3mv3',
  'P3mv3': 'P2mv3',
  'P2mv3': 'P1mv3',
  'P1mv3': 'P0v3',
  'P0v3': 'P3v3',
  'P3v3': 'P2v3',
  'P2v3': 'P1v3',
  'P1v3': 'PC4',
  'PC4': 'PC3',
  'PC3': 'PC2',
  'PC2': 'P4',
  'P4': 'P3',
  'P3': 'P2',
  'P2': 'P1',
  'P1': 'P3v2',
  'P3v2': 'P2v2',
  'P2v2': 'P1v2',
  'P1v2': 'S3',
  'S3': 'S2',
  'S2': 'S1',
  'S1': 'B3',
  'B3': 'B2',
  'B2': 'B1',
  'B1': 'Shared',
  'Shared': 'F1',
  'F1': 'Free',
  'Free': null
};

interface PricingData {
  currentPrice?: { unitPrice: number };
  recommendedPrice?: { unitPrice: number };
}

@Injectable()
export class AzAppServiceUnderutilizedRecommender {
  private readonly logger = new Logger(AzAppServiceUnderutilizedRecommender.name);
  private pricingCache = new Map<string, PricingData>(); // Cache pricing data

  constructor(
    @Inject(forwardRef(() => AzAppService))
    private readonly azAppService: AzAppService,
    private readonly prisma: PrismaService,
  ) {}

  async generateMany(
    orgId: number,
    jobInfoId: number,
    resources: ResourceData[],
  ): Promise<void> {
    if (!resources || resources.length === 0) {
      this.logger.log('No resources to process for underutilized recommendations');
      return;
    }

    const thresholdCategoryIds = [THRESHOLD_CATEGORY_IDS.UNDERUTILIZED_AZ_APP_SERVICE];

    try {
      // Get rules once for all resources
      const rules = await this.azAppService.getThresholdRules(orgId, thresholdCategoryIds);
      
      if (!rules || rules.length === 0) {
        this.logger.warn(`No threshold rules found for orgId: ${orgId}, categoryIds: ${thresholdCategoryIds}`);
        return;
      }

      // Pre-fetch all pricing data to avoid individual queries
      await this.batchFetchPricingData(resources);

      // Process resources in batches to avoid connection pool exhaustion
      for (let i = 0; i < resources.length; i += BATCH_SIZE) {
        const batch = resources.slice(i, i + BATCH_SIZE);
        
        await this.processBatch(batch, rules, jobInfoId, orgId, thresholdCategoryIds[0]);
        
        // Small delay between batches
        if (i + BATCH_SIZE < resources.length) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
    } catch (error) {
      this.logger.error(`Failed to generate underutilized recommendations: ${error.message}`, error.stack);
      throw error;
    }
  }

  private async processBatch(
    resources: ResourceData[],
    rules: any[],
    jobInfoId: number,
    orgId: number,
    thresholdCategoryId: number,
  ): Promise<void> {
    // Process batch with controlled concurrency (max 3 parallel for pricing-heavy operations)
    const concurrencyLimit = 3;
    
    const processResource = async (resource: ResourceData) => {
      try {
        await this.processResource(resource, rules, jobInfoId, orgId, thresholdCategoryId);
      } catch (error) {
        this.logger.error(`Failed to process resource ${resource.id}: ${error.message}`, error.stack);
        // Continue with next resource
      }
    };

    // Process resources with limited concurrency
    for (let i = 0; i < resources.length; i += concurrencyLimit) {
      const chunk = resources.slice(i, i + concurrencyLimit);
      await Promise.all(chunk.map(processResource));
    }
  }

  private async batchFetchPricingData(resources: ResourceData[]): Promise<void> {
    // Extract unique plan-region combinations with their recommended downgrades
    const planRegionCombos = new Set<string>();
    const planRegionMap = new Map<string, { currentPlan: string; recommendedPlan: string; region: string }>();

    resources.forEach(resource => {
      const currentPlan = this.extractCurrentPlan(resource);
      const region = this.extractRegion(resource);
      const recommendedPlan = currentPlan ? ONE_STEP_DOWNGRADES[currentPlan] : null;
      
      if (currentPlan && recommendedPlan && region) {
        const key = `${currentPlan}|${recommendedPlan}|${region}`;
        planRegionCombos.add(key);
        planRegionMap.set(key, { currentPlan, recommendedPlan, region });
      }
    });

    if (planRegionCombos.size === 0) {
      this.logger.log('No valid plan-region combinations found for underutilized pricing lookup');
      return;
    }

    this.logger.log(`Fetching pricing data for ${planRegionCombos.size} unique plan-region combinations`);

    // Extract all unique plans and regions for bulk querying
    const allPlans = new Set<string>();
    const allRegions = new Set<string>();
    
    planRegionMap.forEach(({ currentPlan, recommendedPlan, region }) => {
      allPlans.add(currentPlan);
      allPlans.add(recommendedPlan);
      allRegions.add(region);
    });

    try {
      // Single query to get all relevant pricing data
      const allPrices = await this.prisma.azureAppServicePrice.findMany({
        where: {
          skuName: { in: Array.from(allPlans) },
          armRegionName: { in: Array.from(allRegions) },
          pricingType: 'Consumption',
        },
        orderBy: {
          effectiveDate: 'desc',
        },
      });

      // Build pricing cache for each combination
      planRegionCombos.forEach(combo => {
        const { currentPlan, recommendedPlan, region } = planRegionMap.get(combo)!;
        const cacheKey = `${currentPlan}|${recommendedPlan}|${region}`;

        const currentPrice = allPrices.find(p => 
          p.skuName === currentPlan && p.armRegionName === region
        );
        const recommendedPrice = allPrices.find(p => 
          p.skuName === recommendedPlan && p.armRegionName === region
        );

        this.pricingCache.set(cacheKey, {
          currentPrice: currentPrice ? { unitPrice: currentPrice.unitPrice } : undefined,
          recommendedPrice: recommendedPrice ? { unitPrice: recommendedPrice.unitPrice } : undefined,
        });
      });

      this.logger.log(`Cached pricing data for ${this.pricingCache.size} plan combinations`);

    } catch (error) {
      this.logger.error(`Failed to batch fetch pricing data: ${error.message}`, error.stack);
      // Continue without cache, fallback to individual queries if needed
    }
  }

  private async processResource(
    resource: ResourceData,
    rules: any[],
    jobInfoId: number,
    orgId: number,
    thresholdCategoryId: number,
  ): Promise<void> {
    // Check if we should create/update recommendation for UNDERUTILIZED subType
    const generationInfo = await this.azAppService.shouldGenerate(
      resource, 
      thresholdCategoryId, 
      CustomRecommendationSubTypeEnum.UNDERUTILIZED_APP_SERVICE
    );

    // If no action needed, return early
    if (!generationInfo.shouldCreate && !generationInfo.shouldUpdate) {
      this.logger.log(`No action needed for underutilized recommendation - resource ${resource.id}`);
      return;
    }

    const metrics = await this.azAppService.getObservationMetrics(resource.id, rules);
    if (!metrics) {
      this.logger.log(`No metrics found for resource ${resource.id}`);
      return;
    }

    const isUnderutilized = this.isResourceUnderutilized(metrics, rules, resource.id);
    if (!isUnderutilized) {
      this.logger.log(`Resource ${resource.id} is not underutilized based on metrics`);
      return;
    }

    // Use cached pricing data
    const potentialSaving = this.getPotentialSavingFromCache(resource);
    
    const savings = Math.round(potentialSaving * 100) / 100;

    if (savings <= 0) {
      this.logger.log(`No savings potential for resource ${resource.id}: $${savings}`);
      return;
    }

    const config: RecommendationConfig = {
      subType: CustomRecommendationSubTypeEnum.UNDERUTILIZED_APP_SERVICE,
      priority: DEFAULT_UNDERUTILIZED_PRIORITY,
      title: (resource, savings) => {
        const currentPlan = this.extractCurrentPlan(resource);
        const recommendedPlan = currentPlan ? ONE_STEP_DOWNGRADES[currentPlan] : null;
        return `Save $${savings.toFixed(2)}/month: Downgrade ${currentPlan} → ${recommendedPlan} (${resource.name})`;
      },      
      description: (resource, savings) => this.buildDowngradeDescription(resource, savings),
      action: 'Consider downgrading underutilized Azure App Service to reduce cost',
    };

    // Use the unified method that handles both create and update
    await this.azAppService.createOrUpdateRecommendation(
      resource,
      savings,
      jobInfoId,
      config,
      thresholdCategoryId,
      orgId
    );
  }

  /**
   * Get potential savings using cached pricing data
   */
  private getPotentialSavingFromCache(resourceData: ResourceData): number {
    try {
      const currentCost = this.getCurrentCostFromCache(resourceData);
      const recommendedCost = this.getRecommendedCostFromCache(resourceData);

      if (currentCost <= 0 || recommendedCost <= 0) {
        return 0;
      }

      const savings = currentCost - recommendedCost;
      return savings > 0 ? savings : 0;

    } catch (error) {
      this.logger.error(`Error calculating potential savings for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  async getCurrentCost(orgId: number, resourceData: ResourceData): Promise<number> {
    return this.getCurrentCostFromCache(resourceData);
  }

  private getCurrentCostFromCache(resourceData: ResourceData): number {
    try {
      const currentPlan = this.extractCurrentPlan(resourceData);
      const region = this.extractRegion(resourceData);
      const recommendedPlan = currentPlan ? ONE_STEP_DOWNGRADES[currentPlan] : null;

      if (!currentPlan || !recommendedPlan || !region) {
        this.logger.debug(`Missing data for resource ${resourceData.id}: plan=${currentPlan}, region=${region}`);
        return 0;
      }

      const cacheKey = `${currentPlan}|${recommendedPlan}|${region}`;
      const pricingData = this.pricingCache.get(cacheKey);

      if (!pricingData?.currentPrice) {
        this.logger.debug(`No cached current pricing data for ${cacheKey}`);
        return 0;
      }

      // Convert to monthly cost (24 hours * 30 days)
      const monthlyCost = pricingData.currentPrice.unitPrice * 24 * 30;

      this.logger.debug(`Calculated current cost for ${resourceData.name}: ${currentPlan} = ${monthlyCost.toFixed(2)}/month`);
      return monthlyCost;

    } catch (error) {
      this.logger.error(`Error calculating current cost for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  private getRecommendedCostFromCache(resourceData: ResourceData): number {
    try {
      const currentPlan = this.extractCurrentPlan(resourceData);
      const region = this.extractRegion(resourceData);
      const recommendedPlan = currentPlan ? ONE_STEP_DOWNGRADES[currentPlan] : null;

      if (!currentPlan || !recommendedPlan || !region) {
        return 0;
      }

      const cacheKey = `${currentPlan}|${recommendedPlan}|${region}`;
      const pricingData = this.pricingCache.get(cacheKey);

      if (!pricingData?.recommendedPrice) {
        this.logger.debug(`No cached recommended pricing data for ${cacheKey}`);
        return 0;
      }

      // Convert to monthly cost (24 hours * 30 days)
      return pricingData.recommendedPrice.unitPrice * 24 * 30;

    } catch (error) {
      this.logger.error(`Error calculating recommended cost for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  /**
   * Build description with downgrade suggestion based on current plan
   */
  private buildDowngradeDescription(resource: ResourceData, savings: number): string {
    const currentPlan = this.extractCurrentPlan(resource);
    const recommendedPlan = currentPlan ? ONE_STEP_DOWNGRADES[currentPlan] : null;

    const baseDescription = `The Azure App Service resource "${resource.name}" has been identified as underutilized based on low CPU and memory usage over time.`;
    
    if (currentPlan && recommendedPlan) {
      return `${baseDescription} Currently running on ${currentPlan} plan. Consider downgrading to ${recommendedPlan} to optimize costs. Estimated potential savings: $${savings.toFixed(2)} per month.`;
    } else if (currentPlan && !recommendedPlan) {
      return `${baseDescription} Currently running on ${currentPlan} plan (lowest tier available). Estimated potential savings: $${savings.toFixed(2)} if the resource is no longer needed.`;
    } else {
      return `${baseDescription} Consider reviewing the current App Service plan and downgrading to a lower tier if possible. Estimated potential savings: $${savings.toFixed(2)} per month.`;
    }
  }

  /**
   * Extract current App Service plan from resource data
   */
  private extractCurrentPlan(resource: ResourceData): string | null {
    try {
      const variant = resource.variant as any;
      return variant?.sku?.name || null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Extract region from resource data
   */
  private extractRegion(resource: ResourceData): string | null {
    try {
      const variant = resource.variant as any;
      return variant?.location || null;
    } catch (error) {
      return null;
    }
  }

  // Fallback method for individual pricing lookup (if cache fails)
  private async getPotentialSavingFallback(resourceData: ResourceData): Promise<number> {
    try {
      const currentPlan = this.extractCurrentPlan(resourceData);
      const region = this.extractRegion(resourceData);
      const recommendedPlan = currentPlan ? ONE_STEP_DOWNGRADES[currentPlan] : null;

      if (!currentPlan || !recommendedPlan || !region) {
        return 0;
      }

      // Get current plan pricing
      const currentPlanPrice = await this.prisma.azureAppServicePrice.findFirst({
        where: {
          skuName: currentPlan,
          armRegionName: region,
          pricingType: 'Consumption',
        },
        orderBy: {
          effectiveDate: 'desc',
        },
      });

      // Get recommended plan pricing
      const recommendedPlanPrice = await this.prisma.azureAppServicePrice.findFirst({
        where: {
          skuName: recommendedPlan,
          armRegionName: region,
          pricingType: 'Consumption',
        },
        orderBy: {
          effectiveDate: 'desc',
        },
      });

      if (!currentPlanPrice || !recommendedPlanPrice) {
        return 0;
      }

      // Calculate hourly savings
      const hourlySavings = currentPlanPrice.unitPrice - recommendedPlanPrice.unitPrice;
      
      if (hourlySavings <= 0) {
        return 0;
      }

      // Convert to monthly savings (24 hours * 30 days)
      return hourlySavings * 24 * 30;

    } catch (error) {
      this.logger.error(`Error in fallback pricing calculation for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  private isResourceUnderutilized(
    metrics: Record<number, { avg: number; unit: string }>,
    rules: { thresholdResourceId: number; value: number; unit: string }[],
    resourceId: number,
  ): boolean {
    // Early return if no metrics or rules
    if (!metrics || Object.keys(metrics).length === 0) {
      this.logger.log(`No metrics available for resource ${resourceId}`);
      return false;
    }

    if (!rules || rules.length === 0) {
      this.logger.log(`No rules available for resource ${resourceId}`);
      return false;
    }

    let hasValidMetrics = false;

    for (const [thresholdResourceIdStr, { avg, unit }] of Object.entries(metrics)) {
      const thresholdResourceId = +thresholdResourceIdStr;
      const rule = rules.find(r => r.thresholdResourceId === thresholdResourceId);

      if (!rule || rule.unit !== unit) {
        continue;
      }

      hasValidMetrics = true;

      // For underutilized: if any metric is >= threshold, resource is NOT underutilized
      if (avg >= rule.value) {
        this.logger.log(`Resource ${resourceId} not underutilized: metric ${thresholdResourceId} avg=${avg} >= threshold=${rule.value}`);
        return false;
      }
    }

    if (!hasValidMetrics) {
      this.logger.log(`No valid metrics found for resource ${resourceId} with matching rules`);
      return false;
    }

    this.logger.log(`Resource ${resourceId} identified as underutilized`);
    return true;
  }
}