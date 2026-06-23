import { Injectable, Logger, Inject, forwardRef } from '@nestjs/common';
import { ResourceData } from '@prisma/client';
import { THRESHOLD_CATEGORY_IDS } from '@common/constants/data-threshold-seed.constant';
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum';
import { RecommendationPriority } from '../../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum';
import { PrismaService } from '@modules/prisma/prisma.service';
import { AzAppService, RecommendationConfig } from '../az-app-service.service';
import moment from 'moment';

const DEFAULT_PURCHASE_PLANNING_PRIORITY = RecommendationPriority.HIGH;
const DEFAULT_PERIOD = 90;
const DEFAULT_POTENTIAL_SAVING_PERIOD = 30;
const BATCH_SIZE = 15; // Smaller batch size due to pricing queries

interface PricingData {
  consumptionPrice?: { unitPrice: number };
  reservationPrice?: { unitPrice: number };
}

@Injectable()
export class AzAppServicePurchasePlanningRecommender {
  private readonly logger = new Logger(AzAppServicePurchasePlanningRecommender.name);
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
      this.logger.log('No resources to process for purchase planning recommendations');
      return;
    }

    const thresholdCategoryIds = [THRESHOLD_CATEGORY_IDS.PURCHASE_PLANNING_APP_SERVICE];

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
      this.logger.error(`Failed to generate purchase planning recommendations: ${error.message}`, error.stack);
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
    // Extract unique plan-region combinations
    const planRegionCombos = new Set<string>();
    const planRegionMap = new Map<string, { plan: string; region: string }>();

    resources.forEach(resource => {
      const plan = this.extractCurrentPlan(resource);
      const region = this.extractRegion(resource);
      
      if (plan && region) {
        const key = `${plan}|${region}`;
        planRegionCombos.add(key);
        planRegionMap.set(key, { plan, region });
      }
    });

    if (planRegionCombos.size === 0) {
      this.logger.log('No valid plan-region combinations found for pricing lookup');
      return;
    }

    this.logger.log(`Fetching pricing data for ${planRegionCombos.size} unique plan-region combinations`);

    // Batch fetch consumption and reservation pricing
    try {
      const allPlans = Array.from(planRegionMap.values()).map(item => item.plan);
      const allRegions = Array.from(planRegionMap.values()).map(item => item.region);

      // Get all relevant pricing data in two queries instead of individual queries
      const [consumptionPrices, reservationPrices] = await Promise.all([
        this.prisma.azureAppServicePrice.findMany({
          where: {
            skuName: { in: [...new Set(allPlans)] },
            armRegionName: { in: [...new Set(allRegions)] },
            pricingType: 'Consumption',
          },
          orderBy: {
            effectiveDate: 'desc',
          },
        }),
        this.prisma.azureAppServicePrice.findMany({
          where: {
            skuName: { in: [...new Set(allPlans)] },
            armRegionName: { in: [...new Set(allRegions)] },
            pricingType: 'Reservation',
            reservationTerm: '3 Years'
          },
          orderBy: {
            effectiveDate: 'desc',
          },
        }),
      ]);

      // Build pricing cache
      planRegionCombos.forEach(combo => {
        const { plan, region } = planRegionMap.get(combo)!;
        const cacheKey = `${plan}|${region}`;

        const consumptionPrice = consumptionPrices.find(p => 
          p.skuName === plan && p.armRegionName === region
        );
        const reservationPrice = reservationPrices.find(p => 
          p.skuName === plan && p.armRegionName === region
        );

        this.pricingCache.set(cacheKey, {
          consumptionPrice: consumptionPrice ? { unitPrice: consumptionPrice.unitPrice } : undefined,
          reservationPrice: reservationPrice ? { unitPrice: reservationPrice.unitPrice } : undefined,
        });
      });

      this.logger.log(`Cached pricing data for ${this.pricingCache.size} plan-region combinations`);

    } catch (error) {
      this.logger.error(`Failed to batch fetch pricing data: ${error.message}`, error.stack);
      // Continue without cache, fallback to individual queries
    }
  }

  private async processResource(
    resource: ResourceData,
    rules: any[],
    jobInfoId: number,
    orgId: number,
    thresholdCategoryId: number,
  ): Promise<void> {
    // Check if we should generate a recommendation for this resource
    const generationInfo = await this.azAppService.shouldGenerate(
      resource, 
      thresholdCategoryId, 
      CustomRecommendationSubTypeEnum.PURCHASE_PLANNING_APP_SERVICE
    );

    // If no action needed, return early
    if (!generationInfo.shouldCreate && !generationInfo.shouldUpdate) {
      this.logger.log(`No action needed for purchase planning recommendation - resource ${resource.id}`);
      return;
    }

    const metrics = await this.azAppService.getObservationMetrics(resource.id, rules);
    if (!metrics) {
      this.logger.log(`No metrics found for resource ${resource.id}`);
      return;
    }

    const isEligibleForReservation = this.isResourceEligibleForReservation(metrics, rules, resource.id);
    if (!isEligibleForReservation) {
      this.logger.log(`Resource ${resource.id} not eligible for reservation based on metrics`);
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
      subType: CustomRecommendationSubTypeEnum.PURCHASE_PLANNING_APP_SERVICE,
      priority: DEFAULT_PURCHASE_PLANNING_PRIORITY,
      title: (resource, savings) => `Purchase Planning Opportunity: ${resource.name}`,
      description: (resource, savings) => this.buildReservationDescription(resource, savings),
      action: 'Consider purchasing Azure Reserved Instances to reduce costs for consistent workloads',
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
      const reservationCost = this.getReservationCostFromCache(resourceData);

      if (currentCost <= 0 || reservationCost <= 0) {
        return 0;
      }

      // Calculate 3-year savings
      const total3YearSavings = currentCost - reservationCost;

      if (total3YearSavings <= 0) {
        return 0;
      }

      // Convert to monthly savings (total savings / 36 months)
      const monthlySavings = total3YearSavings / 36;

      this.logger.debug(`Calculated savings for ${resourceData.name}: ${monthlySavings.toFixed(2)}/month`);
      return monthlySavings;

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

      if (!currentPlan || !region) {
        this.logger.debug(`Missing plan (${currentPlan}) or region (${region}) for resource ${resourceData.id}`);
        return 0;
      }

      const cacheKey = `${currentPlan}|${region}`;
      const pricingData = this.pricingCache.get(cacheKey);

      if (!pricingData?.consumptionPrice) {
        this.logger.debug(`No cached consumption pricing data for ${cacheKey}`);
        return 0;
      }

      // Calculate 3-year consumption cost (24 hours * 365 days * 3 years)
      const hoursIn3Years = 24 * 365 * 3;
      const total3YearConsumptionCost = pricingData.consumptionPrice.unitPrice * hoursIn3Years;

      return total3YearConsumptionCost;

    } catch (error) {
      this.logger.error(`Error calculating current cost for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  private getReservationCostFromCache(resourceData: ResourceData): number {
    try {
      const currentPlan = this.extractCurrentPlan(resourceData);
      const region = this.extractRegion(resourceData);

      if (!currentPlan || !region) {
        return 0;
      }

      const cacheKey = `${currentPlan}|${region}`;
      const pricingData = this.pricingCache.get(cacheKey);

      if (!pricingData?.reservationPrice) {
        this.logger.debug(`No cached reservation pricing data for ${cacheKey}`);
        return 0;
      }

      return pricingData.reservationPrice.unitPrice;

    } catch (error) {
      this.logger.error(`Error calculating reservation cost for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  /**
   * Build description with reservation purchase suggestion
   */
  private buildReservationDescription(resource: ResourceData, savings: number): string {
    const currentPlan = this.extractCurrentPlan(resource);
    const region = this.extractRegion(resource);

    const baseDescription = `The Azure App Service resource "${resource.name}" shows consistent usage patterns that make it an excellent candidate for Reserved Instance pricing.`;
    
    let planInfo = '';
    if (currentPlan) {
      planInfo = ` Currently running on ${currentPlan} plan`;
      if (region) {
        planInfo += ` in ${region} region`;
      }
      planInfo += '.';
    }

    return `${baseDescription}${planInfo} By purchasing a 1-year or 3-year Reserved Instance, you can achieve significant cost savings compared to pay-as-you-go pricing. Estimated potential savings: $${savings.toFixed(2)} per month with Reserved Instance pricing.`;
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

      if (!currentPlan || !region) {
        return 0;
      }

      // Get current consumption pricing
      const consumptionPrice = await this.prisma.azureAppServicePrice.findFirst({
        where: {
          skuName: currentPlan,
          armRegionName: region,
          pricingType: 'Consumption',
        },
        orderBy: {
          effectiveDate: 'desc',
        },
      });

      // Get 3-year reservation pricing
      const reservationPrice = await this.prisma.azureAppServicePrice.findFirst({
        where: {
          skuName: currentPlan,
          armRegionName: region,
          pricingType: 'Reservation',
          reservationTerm: '3 Years'
        },
        orderBy: {
          effectiveDate: 'desc',
        },
      });

      if (!consumptionPrice || !reservationPrice) {
        return 0;
      }

      // Calculate savings
      const hoursIn3Years = 24 * 365 * 3;
      const total3YearConsumptionCost = consumptionPrice.unitPrice * hoursIn3Years;
      const total3YearSavings = total3YearConsumptionCost - reservationPrice.unitPrice;
      
      return total3YearSavings > 0 ? total3YearSavings / 36 : 0;

    } catch (error) {
      this.logger.error(`Error in fallback pricing calculation for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  /**
   * Check if resource is eligible for reservation based on consistent usage patterns
   */
  private isResourceEligibleForReservation(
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

    // For purchase planning, we want resources that show consistent usage
    for (const [thresholdResourceIdStr, { avg, unit }] of Object.entries(metrics)) {
      const thresholdResourceId = +thresholdResourceIdStr;
      const rule = rules.find(r => r.thresholdResourceId === thresholdResourceId);

      if (!rule || rule.unit !== unit) {
        continue;
      }

      hasValidMetrics = true;

      // For purchase planning: if any metric is below threshold, resource may not be suitable for reservation
      if (avg < rule.value) {
        this.logger.log(`Resource ${resourceId} not suitable for reservation: metric ${thresholdResourceId} avg=${avg} < threshold=${rule.value}`);
        return false;
      }
    }

    if (!hasValidMetrics) {
      this.logger.log(`No valid metrics found for resource ${resourceId} with matching rules`);
      return false;
    }

    this.logger.log(`Resource ${resourceId} eligible for reservation purchase`);
    return true;
  }
}