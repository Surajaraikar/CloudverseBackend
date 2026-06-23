import { Injectable, Logger, Inject, forwardRef } from '@nestjs/common';
import { Integration, ResourceData, Recommendation } from '@prisma/client';
import { RecommenderInterface } from '@common/interfaces/recommender.interface';
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface';
import { THRESHOLD_CATEGORY_IDS } from '@common/constants/data-threshold-seed.constant';
import { PrismaService } from '@modules/prisma/prisma.service';
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum';
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum';
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum';
import { CloudRecommendationState } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum';
import { RecommendationPriority } from '../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum';
import moment from 'moment';
import { AzAppServiceIdleRecommender } from './idle/az-app-service-idle.service';
import {AzAppServiceUnderutilizedRecommender} from './underutilized/az-app-service-underutilized.service'
import {AzAppServicePurchasePlanningRecommender} from './purchase-planning/service'
import { Prisma } from '@prisma/client';

export interface RecommendationConfig {
  subType: string;
  priority: RecommendationPriority;
  title: (resource: ResourceData, savings: number) => string;
  description: (resource: ResourceData, savings: number) => string;
  action: string;
}

export interface ShouldGenerateResult {
  shouldCreate: boolean;
  existingRecommendationId?: number;
  shouldUpdate: boolean;
}

@Injectable()
export class AzAppService implements RecommenderInterface {
  private readonly DEFAULT_PERIOD = 30;
  private readonly DEFAULT_POTENTIAL_SAVING_PERIOD = 30;
  private readonly logger = new Logger(AzAppService.name);
  private thresholdCategory: any = null; // Cache threshold category

  constructor(
    private readonly prisma: PrismaService,
    @Inject(forwardRef(() => AzAppServiceIdleRecommender))
    private readonly azAppServiceIdleRecommender: AzAppServiceIdleRecommender,
    private readonly azAppServiceUnderutilizedRecommder: AzAppServiceUnderutilizedRecommender,
    private readonly azAppServicePurchasePlanningRecommder:AzAppServicePurchasePlanningRecommender
  ) {}
  
  async getCloudProvider(
    resourceData: ResourceData | any,
  ): Promise<CloudProvider> {
    return resourceData?.jobInfo?.integration?.provider
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options?: any,
  ): Promise<RecommendationCreateInterface[]> {
    const { orgId } = integration;
    const { cloudIds, thresholdCategories } = options || {};

    // Load threshold category once at startup
    await this.ensureThresholdCategory();

    // Determine threshold category IDs based on input or fallback
    const thresholdCategoryIds =
      thresholdCategories?.length > 0
        ? thresholdCategories.map((item) => THRESHOLD_CATEGORY_IDS[item])
        : [
          THRESHOLD_CATEGORY_IDS.AZ_APP_SERVICE,
          THRESHOLD_CATEGORY_IDS.AWS_ELASTIC_BEANSTALK,
        ];
    // Single query to get all data needed
    const mappingResourceType = await this.prisma.thresholdMapping.findMany({
      where: {
        thresholdCategory: {
          status: true,
          id: {
            in: thresholdCategoryIds,
          },
        },
      },
      include: {
        thresholdCategory: true,
      },
    });

    // Organize mappings by resource type ID
    const objMappingType = {};
    mappingResourceType.forEach((item) => {
      objMappingType[item.resourceTypeId] = item;
    });

    const resourceTypeIds = Object.keys(objMappingType).map(Number);

    if (resourceTypeIds.length === 0) {
      return [];
    }

    // Build query for fetching resource data based on jobInfo and resource type
    const jobInfoWhereClause: any = {
      isDeleted: false,
      integration: {
        isDeleted: false,
        id: integration.id,
      },
      resourceTypeId: {
        in: resourceTypeIds,
      },
    };

    const whereClause: any = {
      jobInfo: jobInfoWhereClause,
    };

    if (cloudIds?.length > 0) {
      whereClause.cloudId = { in: cloudIds };
    }

    // Fetch resource data for the matching job info and filters
    const resourceData = await this.prisma.withExtension().resourceData.findMany({
      where: whereClause,
      include: {
        jobInfo: {
          include: {
            integration: true,
          },
        },
      },
    });

    // Group resource data by resource type ID
    const objMappingResourceData = {};
    resourceData.forEach((item) => {
      const resourceTypeId = item.jobInfo.resourceTypeId;
      if (objMappingType[resourceTypeId]) {
        if (!objMappingResourceData[resourceTypeId]) {
          objMappingResourceData[resourceTypeId] = [];
        }
        objMappingResourceData[resourceTypeId].push(item);
      }
    });

    // Run all recommenders sequentially to avoid connection pool exhaustion
    for (const resourceTypeId of resourceTypeIds) {
      if (objMappingResourceData[resourceTypeId]) {
        const resources = objMappingResourceData[resourceTypeId];

        try {
          // Run all 3 recommenders sequentially for each resource group
          await this.azAppServiceIdleRecommender.generateMany(
            orgId,
            jobInfoId,
            resources,
          );
          
          await this.azAppServiceUnderutilizedRecommder.generateMany(
            orgId,
            jobInfoId,
            resources,
          );
          
          await this.azAppServicePurchasePlanningRecommder.generateMany(
            orgId,
            jobInfoId,
            resources,
          );
        } catch (error) {
          this.logger.error(`Failed to generate recommendations for resourceTypeId ${resourceTypeId}: ${error.message}`, error.stack);
          // Continue with next resource type instead of failing entirely
        }
      }
    }

    return [];
  }

  // Cache threshold category to avoid repeated queries
  private async ensureThresholdCategory(): Promise<void> {
    if (!this.thresholdCategory) {
      this.thresholdCategory = await this.prisma.thresholdCategory.findFirst({
        where: {
          type: {
            in: ["AZ_APP_SERVICE", "AWS_ELASTIC_BEANSTALK"],
          },
        },
      });
    }
  }

  // Shared method for getting threshold rules
  async getThresholdRules(orgId: number, categoryIds: number[]) {
    return this.prisma.thresholdSettingTenant.findMany({
      where: {
        orgId,
        thresholdCategoryId: { in: categoryIds },
        status: true,
      },
    });
  }

  // Optimized observation metrics query
  async getObservationMetrics(
    resourceId: number,
    rules: { thresholdResourceId: number; unit: string; value: number }[],
  ): Promise<Record<number, { avg: number; unit: string }> | null> {
    const daysRule = rules.find(r => r.unit === 'day');
    const days = daysRule ? Math.floor(daysRule.value) : 5;
    const fromDate = moment().startOf('day').subtract(days, 'days').toDate();

    // Single query with aggregation to reduce data transfer
    const observations = await this.prisma.thresholdObservation.groupBy({
      by: ['thresholdResourceId', 'unit'],
      where: {
        resourceDataId: resourceId,
        datetime: {
          gte: fromDate,
        },
      },
      _avg: {
        value: true,
      },
      _count: {
        value: true,
      },
    });

    if (!observations.length) return null;

    const averagedMetrics: Record<number, { avg: number; unit: string }> = {};
    observations.forEach((obs) => {
      if (obs._avg.value !== null) {
        averagedMetrics[obs.thresholdResourceId] = {
          avg: obs._avg.value,
          unit: obs.unit,
        };
      }
    });

    return averagedMetrics;
  }

  // Enhanced method to check for duplicates with single query
  async shouldGenerate(
    resourceData: ResourceData, 
    thresholdCategoryId: number, 
    subType: string
  ): Promise<ShouldGenerateResult> {
    await this.ensureThresholdCategory();

    // Single query to get existing recommendation with threshold result
    const existingRecommendation = await this.prisma.recommendation.findFirst({
      where: {
        resourceDataId: resourceData.id,
        subType: subType,
        isDeleted: false,
        isCustom: true,
        type: RecommendationType.APP_SERVICE,
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        thresholdResult: {
          where: {
            thresholdCategoryId: thresholdCategoryId,
          },
          orderBy: {
            datetime: 'desc',
          },
          take: 1,
        },
      },
    });

    if (!existingRecommendation) {
      return { shouldCreate: true, shouldUpdate: false };
    }

    const latestThresholdResult = existingRecommendation.thresholdResult[0];
    
    if (!latestThresholdResult) {
      return { 
        shouldCreate: false, 
        shouldUpdate: true, 
        existingRecommendationId: existingRecommendation.id 
      };
    }

    const state = existingRecommendation.state;
    const prevDate = moment.utc(latestThresholdResult.datetime);
    const today = moment.utc();
    const diffDays = today.diff(prevDate, 'days');
    const period = this.getPeriod(this.thresholdCategory);

    switch (state) {
      case RecommendationState.DISMISSED:
      case RecommendationState.DEPRECATED:
      case RecommendationState.ERROR_PRONE:
        this.logger.log(`Skipping recommendation for resource ${resourceData.id}, subType: ${subType} - state: ${state}`);
        return { shouldCreate: false, shouldUpdate: false };

      case RecommendationState.IMPLEMENTED:
      case RecommendationState.ACTIVE:
        if (diffDays >= period) {
          this.logger.log(`Period expired for resource ${resourceData.id}, subType: ${subType} - updating existing recommendation`);
          return { 
            shouldCreate: false, 
            shouldUpdate: true, 
            existingRecommendationId: existingRecommendation.id 
          };
        } else {
          if (state === RecommendationState.ACTIVE) {
            // Skip threshold result update here to avoid extra queries
            this.logger.log(`Active recommendation ${existingRecommendation.id} still within period`);
          }
          return { shouldCreate: false, shouldUpdate: false };
        }

      default:
        return { 
          shouldCreate: false, 
          shouldUpdate: true, 
          existingRecommendationId: existingRecommendation.id 
        };
    }
  }

  // Batch processing method to reduce individual queries
  async createOrUpdateRecommendationsBatch(
    recommendations: Array<{
      resource: ResourceData;
      savings: number;
      jobInfoId: number;
      config: RecommendationConfig;
      thresholdCategoryId: number;
      orgId: number;
    }>
  ): Promise<void> {
    if (recommendations.length === 0) return;

    // Get all existing recommendations in one query
    const resourceIds = recommendations.map(r => r.resource.id);
    const subTypes = recommendations.map(r => r.config.subType);

    const existingRecommendations = await this.prisma.recommendation.findMany({
      where: {
        resourceDataId: { in: resourceIds },
        subType: { in: subTypes },
        isDeleted: false,
        isCustom: true,
        type: RecommendationType.APP_SERVICE,
      },
      include: {
        thresholdResult: {
          orderBy: {
            datetime: 'desc',
          },
          take: 1,
        },
      },
    });

    // Create lookup map
    const existingMap = new Map();
    existingRecommendations.forEach(rec => {
      const key = `${rec.resourceDataId}-${rec.subType}`;
      existingMap.set(key, rec);
    });

    // Process in batches to avoid overwhelming the connection pool
    const batchSize = 10;
    for (let i = 0; i < recommendations.length; i += batchSize) {
      const batch = recommendations.slice(i, i + batchSize);
      
      await Promise.all(batch.map(async (item) => {
        const key = `${item.resource.id}-${item.config.subType}`;
        const existing = existingMap.get(key);
        
        try {
          if (existing) {
            await this.updateExistingRecommendation(
              existing.id,
              item.resource,
              item.savings,
              item.config,
              item.orgId
            );
          } else {
            await this.createRecommendationWithThresholdResult(
              item.resource,
              item.savings,
              item.jobInfoId,
              item.config,
              item.orgId
            );
          }
        } catch (error) {
          this.logger.error(`Failed to process recommendation for resource ${item.resource.id}: ${error.message}`);
          // Continue with other recommendations
        }
      }));
    }
  }

  // Single method for both create and update
  async createOrUpdateRecommendation(
    resource: ResourceData,
    savings: number,
    jobInfoId: number,
    config: RecommendationConfig,
    thresholdCategoryId: number,
    orgId: number,
  ): Promise<void> {
    const generationInfo = await this.shouldGenerate(
      resource, 
      thresholdCategoryId, 
      config.subType
    );

    if (generationInfo.shouldCreate) {
      await this.createRecommendationWithThresholdResult(
        resource,
        savings,
        jobInfoId,
        config,
        orgId
      );
      this.logger.log(`Created new recommendation for resource ${resource.id}, subType: ${config.subType}`);
    } else if (generationInfo.shouldUpdate && generationInfo.existingRecommendationId) {
      await this.updateExistingRecommendation(
        generationInfo.existingRecommendationId,
        resource,
        savings,
        config,
        orgId
      );
      this.logger.log(`Updated existing recommendation ${generationInfo.existingRecommendationId} for resource ${resource.id}, subType: ${config.subType}`);
    } else {
      this.logger.log(`No action needed for resource ${resource.id}, subType: ${config.subType}`);
    }
  }

  // Optimized update method
  async updateExistingRecommendation(
    recommendationId: number,
    resource: ResourceData,
    savings: number,
    config: RecommendationConfig,
    orgId: number,
  ): Promise<void> {
    try {
      // Single transaction for atomic updates
      const currentCost = await this.getCurrentCost(orgId, resource);
      await this.prisma.$transaction(async (tx) => {
        const updatedRecommendation = await tx.recommendation.update({
          where: { id: recommendationId },
          data: {
            currentCost,
            potentialSaving: savings,
            title: config.title(resource, savings),
            description: config.description(resource, savings),
            action: config.action,
            priority: config.priority,
            state: RecommendationState.ACTIVE,
            cloudState: CloudRecommendationState.ACTIVE,
          },
        });
        
        await this.saveThresholdResultInTransaction(tx, updatedRecommendation);
      });
    } catch (error) {
      this.logger.error(`Failed to update recommendation ${recommendationId} for resource ${resource.id}: ${error.message}`, error.stack);
      throw error;
    }
  }

  // Optimized create method
  async createRecommendationWithThresholdResult(
    resource: ResourceData,
    savings: number,
    jobInfoId: number,
    config: RecommendationConfig,
    orgId: number,
  ): Promise<void> {
    const currentCost = await this.getCurrentCost(orgId, resource);
    const recommendation: RecommendationCreateInterface = {
      jobInfoId,
      resourceDataId: resource.id,
      regionId: resource.regionId,
      currentCost,
      potentialSaving: savings,
      currencyUnit: 'USD',
      provider: await this.getCloudProvider(resource),
      priority: config.priority,
      category: 'COST',
      state: RecommendationState.ACTIVE,
      cloudState: CloudRecommendationState.ACTIVE,
      recommendationCloudId: resource.cloudId,
      type: RecommendationType.APP_SERVICE,
      subType: config.subType,
      isCustom: true,
      title: config.title(resource, savings),
      description: config.description(resource, savings),
      action: config.action,
    };

    try {
      await this.prisma.$transaction(async (tx) => {
        const createdRecommendation = await tx.recommendation.create({ 
          data: recommendation 
        });
        
        await this.saveThresholdResultInTransaction(tx, createdRecommendation);
      });
    } catch (error) {
      this.logger.error(`Failed to create recommendation and threshold result for resource ${resource.id}: ${error.message}`, error.stack);
      throw error;
    }
  }

  // Simplified period calculation
  private getPeriod(category: { id: number; unit?: string; value?: number }): number {
    return category?.value && category?.unit === 'day' ? Math.floor(category.value) : 30;
  }

  // Optimized threshold result saving
  async saveThresholdResult(recommendation: Recommendation): Promise<void> {
    try {
      await this.ensureThresholdCategory();

      if (!this.thresholdCategory) {
        this.logger.warn(`Threshold category not found for type AZ_APP_SERVICE`);
        return;
      }

      const period = this.getPeriod(this.thresholdCategory);
      const now = moment().utc();

      const thresholdResult = {
        recommendationId: recommendation.id,
        resourceDataId: recommendation.resourceDataId,
        thresholdCategoryId: this.thresholdCategory.id,
        datetime: now.startOf('day').toISOString(),
        startTime: now.clone().subtract(period, 'days').toISOString(),
        endTime: now.toISOString(),
      };

      await this.prisma.thresholdResult.createMany({
        data: [thresholdResult],
        skipDuplicates: true,
      });

    } catch (error) {
      this.logger.error(`Failed to save threshold result: ${error.message}`, error.stack);
      throw error;
    }
  }

  // Transaction version for use within transactions
  private async saveThresholdResultInTransaction(tx: any, recommendation: Recommendation): Promise<void> {
    await this.ensureThresholdCategory();

    if (!this.thresholdCategory) {
      throw new Error(`Threshold category not found for type AZ_APP_SERVICE`);
    }

    const period = this.getPeriod(this.thresholdCategory);
    const now = moment().utc();

    const thresholdResult = {
      recommendationId: recommendation.id,
      resourceDataId: recommendation.resourceDataId,
      thresholdCategoryId: this.thresholdCategory.id,
      datetime: now.startOf('day').toISOString(),
      startTime: now.clone().subtract(period, 'days').toISOString(),
      endTime: now.toISOString(),
    };

    await tx.thresholdResult.createMany({
      data: [thresholdResult],
      skipDuplicates: true,
    });
  }
  
  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const startDate = moment().utc().subtract(this.DEFAULT_PERIOD, 'days').toDate();
    const endDate = moment().utc().toDate();
  
    const historicalData = await this.prisma.$queryRaw<
      { amountInUsd: number | null }[]
    >`
      SELECT AVG(cd."amountInUsd") AS "amountInUsd"
      FROM cloud_provider_driver.cost_daily cd
      JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
      JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
      WHERE LOWER(cd."cloudId") = LOWER(${Prisma.raw(resourceData.cloudId)})  // SQL injection safe
        AND cd."startDate" >= ${startDate}
        AND cd."endDate" <= ${endDate}
        AND i."isDeleted" = false
        AND i."orgId" = ${orgId}
    `;
  
    const avgDailyCost = historicalData[0]?.amountInUsd ?? 0;
    
    this.logger.log({
      describe: 'getCurrentCost',
      cloudId: resourceData.cloudId,
      orgId,
      avgDailyCost,
      monthlyCost: avgDailyCost * this.DEFAULT_POTENTIAL_SAVING_PERIOD
    });
  
    return avgDailyCost * this.DEFAULT_POTENTIAL_SAVING_PERIOD;
  }
}