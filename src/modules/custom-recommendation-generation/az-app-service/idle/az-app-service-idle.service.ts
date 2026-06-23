import { Injectable, Logger, Inject, forwardRef } from '@nestjs/common';
import { ResourceData } from '@prisma/client';
import { THRESHOLD_CATEGORY_IDS } from '@common/constants/data-threshold-seed.constant';
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum';
import { RecommendationPriority } from '../../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum';
import { PrismaService } from '@modules/prisma/prisma.service';
import { AzAppService, RecommendationConfig } from '../az-app-service.service';
import moment from 'moment';

const DEFAULT_IDLE_PRIORITY = RecommendationPriority.HIGH;
const DEFAULT_PERIOD = 90;
const DEFAULT_POTENTIAL_SAVING_PERIOD = 30;
const BATCH_SIZE = 20; // Process resources in batches

@Injectable()
export class AzAppServiceIdleRecommender {
  private readonly logger = new Logger(AzAppServiceIdleRecommender.name);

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
      this.logger.log('No resources to process for idle recommendations');
      return;
    }

    const thresholdCategoryIds = [THRESHOLD_CATEGORY_IDS.IDLE_AZ_APP_SERVICE, THRESHOLD_CATEGORY_IDS.IDLE_AWS_ELASTIC_BEANSTALK];

    try {
      // Get rules once for all resources
      const rules = await this.azAppService.getThresholdRules(orgId, thresholdCategoryIds);
      
      if (!rules || rules.length === 0) {
        this.logger.warn(`No threshold rules found for orgId: ${orgId}, categoryIds: ${thresholdCategoryIds}`);
        return;
      }

      // Pre-fetch all cost data in batches to reduce individual queries
      const costDataMap = await this.batchGetCostData(orgId, resources);

      // Process resources in batches to avoid connection pool exhaustion
      for (let i = 0; i < resources.length; i += BATCH_SIZE) {
        const batch = resources.slice(i, i + BATCH_SIZE);
        
        // Process batch with limited concurrency
        await this.processBatch(batch, rules, jobInfoId, orgId, thresholdCategoryIds[0], costDataMap);
        await this.processBatch(batch, rules, jobInfoId, orgId, thresholdCategoryIds[1], costDataMap);

        // Small delay between batches to prevent overwhelming the connection pool
        if (i + BATCH_SIZE < resources.length) {
          await new Promise(resolve => setTimeout(resolve, 50));
        }
      }
    } catch (error) {
      this.logger.error(`Failed to generate idle recommendations: ${error.message}`, error.stack);
      throw error;
    }
  }

  private async processBatch(
    resources: ResourceData[],
    rules: any[],
    jobInfoId: number,
    orgId: number,
    thresholdCategoryId: number,
    costDataMap: Map<string, number>,
  ): Promise<void> {
    // Process batch with controlled concurrency (max 5 parallel)
    const concurrencyLimit = 5;
    const semaphore = new Array(concurrencyLimit).fill(null);
    
    const processResource = async (resource: ResourceData) => {
      try {
        await this.processResource(resource, rules, jobInfoId, orgId, thresholdCategoryId, costDataMap);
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

  private async batchGetCostData(orgId: number, resources: ResourceData[]): Promise<Map<string, number>> {
    const cloudIds = [...new Set(resources.map(r => r.cloudId))]; // Remove duplicates
    const costDataMap = new Map<string, number>();

    if (cloudIds.length === 0) {
      return costDataMap;
    }

    try {
      const startDate = moment().utc().subtract(DEFAULT_PERIOD, 'days').toDate();
      const endDate = moment().utc().toDate();

      // Single query to get all cost data
      const costData = await this.prisma.costDaily.groupBy({
        by: ['cloudId'],
        where: {
          cloudId: {
            in: cloudIds,
            mode: 'insensitive',
          },
          jobInfo: {
            integration: {
              isDeleted: false,
              orgId,
            },
          },
          startDate: {
            gte: startDate,
          },
          endDate: {
            lte: endDate,
          },
        },
        _avg: {
          amountInUsd: true,
        },
      });

      // Build lookup map
      costData.forEach(item => {
        if (item.cloudId && item._avg.amountInUsd) {
          const potentialSaving = item._avg.amountInUsd * DEFAULT_POTENTIAL_SAVING_PERIOD;
          costDataMap.set(item.cloudId.toLowerCase(), potentialSaving);
        }
      });

      this.logger.log(`Fetched cost data for ${costData.length} resources out of ${cloudIds.length} cloud IDs`);
      
    } catch (error) {
      this.logger.error(`Failed to batch fetch cost data: ${error.message}`, error.stack);
      // Return empty map, individual processing will handle missing data
    }

    return costDataMap;
  }

  private async processResource(
    resource: ResourceData,
    rules: any[],
    jobInfoId: number,
    orgId: number,
    thresholdCategoryId: number,
    costDataMap: Map<string, number>,
  ): Promise<void> {
    // Check if we should create/update recommendation for IDLE subType
    const generationInfo = await this.azAppService.shouldGenerate(
      resource, 
      thresholdCategoryId, 
      CustomRecommendationSubTypeEnum.IDLE_APP_SERVICE
    );

    // If no action needed, return early
    if (!generationInfo.shouldCreate && !generationInfo.shouldUpdate) {
      this.logger.log(`No action needed for idle recommendation - resource ${resource.id}`);
      return;
    }

    const metrics = await this.azAppService.getObservationMetrics(resource.id, rules);
    if (!metrics) {
      this.logger.log(`No metrics found for resource ${resource.id}`);
      return;
    }

    const isIdle = this.isResourceIdle(metrics, rules, resource.id);
    if (!isIdle) {
      this.logger.log(`Resource ${resource.id} is not idle based on metrics`);
      return;
    }

    // Use pre-fetched cost data
    const potentialSaving = costDataMap.get(resource.cloudId?.toLowerCase()) || 0;
    const savings = Math.round(potentialSaving * 100) / 100;

    if (savings <= 0) {
      this.logger.log(`No savings potential for resource ${resource.id}: $${savings}`);
      return;
    }

    const config: RecommendationConfig = {
      subType: CustomRecommendationSubTypeEnum.IDLE_APP_SERVICE,
      priority: DEFAULT_IDLE_PRIORITY,
      title: (resource, savings) => `Idle App Service Detected: ${resource.name}`,
      description: (resource, savings) => 
        `The App Service resource "${resource.name}" has been identified as idle based on low CPU and memory usage over time. Estimated savings: $${savings.toFixed(2)} if shut down.`,
      action: 'Shut down idle App Service to reduce cost',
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

  // Fallback method for individual cost calculation (if batch fails)
  private async getPotentialSavingFallback(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    return this.getCurrentCost(orgId, resourceData);
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    try {
      const startDate = moment().utc().subtract(DEFAULT_PERIOD, 'days').toDate();
      const endDate = moment().utc().toDate();

      const historicalData = await this.prisma.costDaily.aggregate({
        where: {
          cloudId: {
            equals: resourceData.cloudId,
            mode: 'insensitive',
          },
          jobInfo: {
            integration: {
              isDeleted: false,
              orgId,
            },
          },
          startDate: {
            gte: startDate,
          },
          endDate: {
            lte: endDate,
          },
        },
        _avg: {
          amountInUsd: true,
        },
      });

      return (historicalData._avg.amountInUsd || 0) * DEFAULT_POTENTIAL_SAVING_PERIOD;
    } catch (error) {
      this.logger.error(`Failed to get current cost for resource ${resourceData.id}: ${error.message}`);
      return 0;
    }
  }

  private isResourceIdle(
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

      // For idle: if any metric is >= threshold, resource is NOT idle
      if (avg >= rule.value) {
        this.logger.log(`Resource ${resourceId} not idle: metric ${thresholdResourceId} avg=${avg} >= threshold=${rule.value}`);
        return false;
      }
    }

    if (!hasValidMetrics) {
      this.logger.log(`No valid metrics found for resource ${resourceId} with matching rules`);
      return false;
    }

    this.logger.log(`Resource ${resourceId} identified as idle`);
    return true;
  }
}