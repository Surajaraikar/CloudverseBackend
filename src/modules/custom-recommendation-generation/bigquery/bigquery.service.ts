import { BigQuery } from '@google-cloud/bigquery'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Prisma } from '@prisma/client'
import { ThresholdCategoryEnum } from '../../../common/enums/threshold-category.enum'
import NumberUtils from '../../../utils/number.utils'
const DEFAULT_ORG = 0
const DEFAULT_INTERVAL_DAYS = 90
const BIGQUERY_SKU_ID = '1DF5-1F98-1DD1'
@Injectable()
export class BigQueryRecommendationService {
  private logger = new Logger(BigQueryRecommendationService.name)

  constructor(private readonly prisma: PrismaService) {}

  async getThresholdSetting(
    orgId: number,
    type: ThresholdCategoryEnum,
  ): Promise<any> {
    const query = Prisma.sql`
    WITH org_specific AS (
    SELECT tst.value, tst.unit, tr.type
      FROM cloud_provider_driver.threshold_setting_tenant tst
      JOIN cloud_provider_driver.threshold_category tc ON tc.id = tst."thresholdCategoryId" AND tc."type" = ${type}
      JOIN cloud_provider_driver.threshold_resource tr on tr.id = tst."thresholdResourceId"
      WHERE tst."orgId" = ${orgId})
    SELECT * FROM org_specific
    UNION ALL
    SELECT * FROM (
      SELECT tst.value, tst.unit, tr.type
      FROM cloud_provider_driver.threshold_setting_tenant tst
      JOIN cloud_provider_driver.threshold_category tc ON tc.id = tst."thresholdCategoryId" AND tc."type" = ${type}
      JOIN cloud_provider_driver.threshold_resource tr on tr.id = tst."thresholdResourceId"
      WHERE tst."orgId" = ${DEFAULT_ORG}
    ) default_settings
    WHERE NOT EXISTS (SELECT 1 FROM org_specific)
    `
    const result = await this.prisma.$queryRaw<
      { value: number; unit: string; type: string }[]
    >(query)
    const settings = {}
    for (const row of result) {
      settings[row.type] = {
        value: row.value,
        unit: row.unit,
      }
    }
    return settings
  }
  
  async generateRecommendationForOrg(orgId: number): Promise<any> {
    const settings = await this.getThresholdSetting(
      orgId,
      ThresholdCategoryEnum.BIGQUERY_QUERY,
    )

    const metrics = await this.getBigQueryAvailableMetrics(orgId, settings)
    await this.insertingRecommendation(
      metrics[0],
      ThresholdCategoryEnum.BIGQUERY_QUERY,
      orgId,
    )
    await this.generateIdleRecommendations(orgId)
    await this.generateUnderutilizedRecommendations(orgId)
  }
  
  async fetchAll(jobInfoId: number, integration: any): Promise<any[]> {
    this.logger.log(`Fetching BigQuery recommendations for integration ${integration.id}, org ${integration.orgId}`)
    
    try {
      await this.generateIdleRecommendations(integration.orgId)
      await this.generateUnderutilizedRecommendations(integration.orgId)
      return []
    } catch (error) {
      this.logger.error(`❌ Error in BigQuery fetchAll:`, error)
      throw error
    }
  }
  
  private bytesToGB(bytes: number): string {
    const gb = bytes / (1024 * 1024 * 1024)
    return NumberUtils.setPrecision(gb, 2).toString()
  }

  async generateIdleRecommendations(orgId: number): Promise<any> {
    this.logger.log(`Generating BigQuery IDLE storage recommendations for org ${orgId}`)
    
    const settings = await this.getThresholdSetting(orgId, ThresholdCategoryEnum.BIGQUERY_STORAGE)
    const idleMetrics = await this.getBigQueryIdleStorageMetrics(orgId, settings)
    
    if (idleMetrics?.length > 0) {
      await this.insertingRecommendation(
        idleMetrics,
        ThresholdCategoryEnum.BIGQUERY_STORAGE,
        orgId,
      )
    }
  }

  async generateUnderutilizedRecommendations(orgId: number): Promise<any> {
    this.logger.log(`Generating BigQuery UNDERUTILIZED compute recommendations for org ${orgId}`)
    
    const settings = await this.getThresholdSetting(orgId, ThresholdCategoryEnum.BIGQUERY_QUERY)
    const underutilizedMetrics = await this.getBigQueryUnderutilizedComputeMetrics(orgId, settings)
    
    if (underutilizedMetrics?.length > 0) {
      await this.insertingRecommendation(
        underutilizedMetrics,
        ThresholdCategoryEnum.BIGQUERY_QUERY,
        orgId,
      )
    }
  }

async getBigQueryIdleStorageMetrics(orgId: number, settings: any) {
  this.logger.log(`Analyzing BigQuery storage costs from cost_daily for org ${orgId}`)
  
  const costThreshold = settings?.BIGQUERY_STORAGE_COST_THRESHOLD?.value || 10
  const periodDays = settings?.BIGQUERY_STORAGE_PERIOD_DAYS?.value || 90
  
  const jobInfo = await this.getAnyBigQueryJobInfo(orgId)
  if (!jobInfo) return []

  const idleStorageResources = await this.prisma.$queryRaw<any[]>`
    SELECT 
      rd.id as resource_data_id,
      rd."cloudId",
      rd.name,
      rd."regionId",
      SUM(cd."amountInUsd") as total_storage_cost,
      COUNT(cd.id) as cost_records,
      AVG(cd."amountInUsd") as avg_daily_cost,
      MAX(cd."startDate") as last_cost_date,
      MIN(cd."startDate") as first_cost_date
    FROM cloud_provider_driver.resource_data rd
    INNER JOIN cloud_provider_driver.cost_daily cd ON (
      cd."cloudId" = rd."cloudId"
      AND cd."jobInfoId" = rd."jobInfoId"
      AND cd."startDate" >= (CURRENT_DATE - INTERVAL '${periodDays} days')
      AND cd."amountInUsd" > 0
    )
    JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
    JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
    WHERE rd."jobInfoId" = ${jobInfo.id}
      AND rd."isDeleted" = false
      AND i."orgId" = ${orgId}
      AND i."provider" = 'GCP'
      AND i."isDeleted" = false
      AND (
        rd."cloudId" ILIKE '%dataset%' OR 
        rd."cloudId" ILIKE '%table%' OR 
        rd.name ILIKE '%storage%' OR
        rd.name ILIKE '%dataset%'
      )
    GROUP BY rd.id, rd."cloudId", rd.name, rd."regionId"
    HAVING SUM(cd."amountInUsd") > ${costThreshold}
    ORDER BY total_storage_cost DESC
    LIMIT 10
  `

  const recommendations = idleStorageResources.map((resource, index) => {
    const costAmount = parseFloat(resource.total_storage_cost)
    const daysWithCosts = resource.cost_records
    const avgDailyCost = parseFloat(resource.avg_daily_cost)
    
    const isLongTermStorage = resource.last_cost_date <= new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)
    const isLowUtilization = avgDailyCost < (costAmount / periodDays * 0.2)
    
    return {
      recommendationCloudId: `${resource.cloudId}-idle-storage`,
      description: `Idle BigQuery storage "${resource.name}" with ${daysWithCosts} days of costs totaling $${NumberUtils.setPrecision(costAmount, 2)}. ${isLongTermStorage ? 'Enable long-term storage for 50% savings.' : 'Consider archiving or deleting unused datasets/tables.'}`,
      priority: costAmount > 100 ? 'HIGH' : costAmount > 50 ? 'MEDIUM' : 'LOW',
      potentialSaving: NumberUtils.setPrecision(costAmount * (isLongTermStorage ? 0.5 : 0.3), 2),
      currentCost: NumberUtils.setPrecision(costAmount, 2),
      cloudState: 'ACTIVE',
      jobInfoId: jobInfo.id,
      resourceDataId: resource.resource_data_id,
      regionId: resource.regionId || 'us-central1',
      category: 'COST',
      state: 'ACTIVE',
      type: 'ACCOUNT',
      isCustom: true,
      subType: 'BIGQUERY_IDLE_STORAGE',
      currencyUnit: 'USD',
      userEmail: `Delete stale table (${isLongTermStorage ? 'long-term storage eligible' : 'unused storage'})`
    }
  })

  this.logger.log(`Generated ${recommendations.length} idle storage recommendations from cost_daily`)
  return recommendations
}

async getBigQueryUnderutilizedComputeMetrics(orgId: number, settings: any) {
  this.logger.log(`Analyzing BigQuery compute usage from gcp_cost_and_usage for org ${orgId}`)
  
  const costThreshold = settings?.BIGQUERY_QUERY_COST_THRESHOLD?.value || 50
  
  const jobInfo = await this.getAnyBigQueryJobInfo(orgId)
  if (!jobInfo) return []

  const underutilizedComputeResources = await this.prisma.$queryRaw<any[]>`
    SELECT 
      gcau."resourceId",
      gcau.cost,
      gcau.region,
      gcau."serviceDescription",
      gcau."usageAmount",
      gcau."usageUnit",
      gcau."usageStartTime",
      AVG(gcau."usageAmount") OVER (PARTITION BY gcau."resourceId") as avg_usage,
      MAX(gcau."usageAmount") OVER (PARTITION BY gcau."resourceId") as peak_usage,
      COUNT(*) OVER (PARTITION BY gcau."resourceId") as usage_records,
      SUM(gcau.cost) OVER (PARTITION BY gcau."resourceId") as total_cost
    FROM cloud_provider_driver.gcp_cost_and_usage gcau
    WHERE gcau."serviceDescription" ILIKE '%BigQuery%'
      AND gcau."usageStartTime" >= (CURRENT_DATE - INTERVAL '${DEFAULT_INTERVAL_DAYS} days')
      AND gcau.cost > 0
      AND gcau."usageAmount" > 0
      AND (
        gcau."resourceId" ILIKE '%job_%' OR 
        gcau."resourceId" ILIKE '%bquxjob%' OR
        gcau."resourceId" ILIKE '%script_job%' OR
        gcau."resourceId" ILIKE '%scheduled_query%' OR
        gcau."resourceId" ILIKE '%slot%' OR
        gcau."resourceId" ILIKE '%reservation%'
      )
    ORDER BY gcau.cost DESC
  `

  const resourceGroups = new Map()
  underutilizedComputeResources.forEach(record => {
    const key = record.resourceId
    if (!resourceGroups.has(key)) {
      resourceGroups.set(key, {
        resourceId: record.resourceId,
        totalCost: parseFloat(record.total_cost),
        avgUsage: parseFloat(record.avg_usage),
        peakUsage: parseFloat(record.peak_usage),
        usageRecords: record.usage_records,
        region: record.region,
        serviceDescription: record.serviceDescription,
        usageUnit: record.usageUnit
      })
    }
  })

  const recommendations = Array.from(resourceGroups.values())
  .filter(resource => {
    const utilizationRatio = resource.peakUsage > 0 ? resource.avgUsage / resource.peakUsage : 0
    const isUnderutilized = utilizationRatio < 0.4 || resource.totalCost > costThreshold
    return isUnderutilized
  })
  .slice(0, 10)
  .map((resource, index) => {
    const utilizationRatio = resource.peakUsage > 0 ? resource.avgUsage / resource.peakUsage : 0
    const efficiencyScore = Math.round(utilizationRatio * 100)
    
    const currentUsageGB = this.bytesToGB(resource.avgUsage)
    const recommendedUsageGB = this.bytesToGB(resource.avgUsage * 0.7)
    
    return {
      recommendationCloudId: `${resource.resourceId}-underutilized-compute`,
      description: `Underutilized BigQuery compute resource "${resource.resourceId}" with ${efficiencyScore}% efficiency (avg: ${currentUsageGB}GB vs peak: ${this.bytesToGB(resource.peakUsage)}GB). Total cost: $${NumberUtils.setPrecision(resource.totalCost, 2)}.`,
      priority: resource.totalCost > 100 ? 'HIGH' : resource.totalCost > 50 ? 'MEDIUM' : 'LOW',
      potentialSaving: NumberUtils.setPrecision(resource.totalCost * 0.3, 2),
      currentCost: NumberUtils.setPrecision(resource.totalCost, 2),
      cloudState: 'ACTIVE',
      jobInfoId: jobInfo.id,
      resourceDataId: resource.resourceId,
      regionId: resource.region || 'us-central1',
      category: 'COST',
      state: 'ACTIVE',
      type: 'ACCOUNT',
      isCustom: true,
      subType: 'BIGQUERY_UNDERUTILIZED_SLOTS',
      currencyUnit: 'USD',
      userEmail: `Optimize underutilized slots (${efficiencyScore}% efficiency - optimize query patterns)`,
      fromValue: `${currentUsageGB}GB`,
      toValue: `${recommendedUsageGB}GB`,
      optimizationAction: `optimize from ${currentUsageGB}GB to ${recommendedUsageGB}GB`
    }
  })  

  this.logger.log(`Generated ${recommendations.length} underutilized compute recommendations from gcp_cost_and_usage`)
  return recommendations
}

  async getAnyBigQueryJobInfo(orgId: number) {
    let jobInfo = await this.prisma.jobInfo.findFirst({
      where: {
        integration: { 
          orgId,
          provider: 'GCP',
          isDeleted: false 
        },
        resourceType: { 
          name: 'CustomRecommendationGenerationBigQuery'
        },
        isDeleted: false
      }
    })

    if (!jobInfo) {
      jobInfo = await this.prisma.jobInfo.findFirst({
        where: {
          integration: { 
            orgId,
            provider: 'GCP',
            isDeleted: false 
          },
          resourceType: { 
            name: { contains: 'BigQuery' }
          },
          isDeleted: false
        },
        orderBy: { id: 'desc' }
      })
    }

    if (!jobInfo) {
      this.logger.warn(`No BigQuery job info found for org ${orgId}`)
      return null
    }

    return jobInfo
  }

  async insertingRecommendation(
    metrics: any[],
    subType: ThresholdCategoryEnum,
    orgId: number,
  ): Promise<any> {
    const recommendationsWithCost = await Promise.all(
      metrics.map(async (metric) => {
        const currentCost = await this.getCurrentCost(orgId, metric);
        
        return {
          provider: CloudProvider.GCP,
          recommendationCloudId: metric.recommendationCloudId,
          description: metric.description,
          title: this.buildBigQueryQueryRecommendation(
            metric.userEmail,
            metric.potentialSaving,
            metric.resourceDataId,
            metric,
          ),
          priority: metric.priority,
          potentialSaving: metric.potentialSaving,
          currentCost,
          cloudState: metric.cloudState,
          jobInfoId: metric.jobInfoId,
          resourceDataId: metric.resourceDataId,
          regionId: metric.regionId,
          category: metric.category,
          state: metric.state,
          type: metric.type,
          isCustom: metric.isCustom,
          subType: metric.subType,
          currencyUnit: metric.currencyUnit,
          action: 'Optimize BigQuery idle and underutilized resources.',
          variant: {
            currentMonthlyCost: currentCost,
            savingsPercentage: currentCost > 0 ? `${((metric.potentialSaving / currentCost) * 100).toFixed(1)}%` : 'N/A',
            optimizationType: subType === ThresholdCategoryEnum.BIGQUERY_STORAGE ? 'Idle Storage' : 'Underutilized Compute'
          }
        };
      })
    );
  
    const existingRecs = await this.prisma.recommendation.findMany({
      where: {
        recommendationCloudId: { in: recommendationsWithCost.map(d => d.recommendationCloudId) },
        jobInfo: { integration: { orgId } },
      },
      select: { recommendationCloudId: true },
    });
    
    const existingIds = new Set(existingRecs.map(r => r.recommendationCloudId));
    const newRecommendations = recommendationsWithCost.filter(d => !existingIds.has(d.recommendationCloudId));
    
    if (newRecommendations.length > 0) {
      await this.prisma.recommendation.createMany({
        data: newRecommendations,
        skipDuplicates: true,
      });
    }
  }  

  buildBigQueryQueryRecommendation(
    userEmail: string,
    saving: number,
    jobId: string,
    metric?: any,
  ) {
    const savingsPct = metric?.currentCost ? ` (${((saving / metric.currentCost) * 100).toFixed(1)}%)` : '';
    
    if (userEmail.includes('Delete stale table')) {
      return `Save $${NumberUtils.setPrecision(saving, 2)}${savingsPct} / Month by deleting stale table: ${jobId}`;
    } else if (userEmail.includes('Optimize underutilized slots')) {
      if (metric?.optimizationAction) {
        return `Save $${NumberUtils.setPrecision(saving, 2)}${savingsPct} / Month by ${metric.optimizationAction}: ${jobId}`;
      }
      return `Save $${NumberUtils.setPrecision(saving, 2)}${savingsPct} / Month by optimizing underutilized slots: ${jobId}`;  
    } else {
      return `Save $${NumberUtils.setPrecision(saving, 2)}${savingsPct} / Month by optimizing the query ran by user email - ${userEmail} - Job Id - ${jobId}`;
    }
  }  

  async getBigQueryAvailableMetrics(orgId: number, settings: any) {
    const {
      BIGQUERY_TOTAL_BYTES_PROCESSED,
      BIGQUERY_DURATION_SECONDS,
      BIGQUERY_PERIOD_DAYS,
    } = settings
    const externalQuery = process.env.BIGQUERY_EXTERNAL_DB
    const metricsTable = process.env.BIGQUERY_METRICS_TABLE
    const query = `
    WITH job_id as (
    SELECT * FROM EXTERNAL_QUERY(
      '${externalQuery}',
      '''
        select ji.id, ji."integrationId", i."cloudIdentity" as project_id, i."orgId" as org_id
        from cloud_provider_driver.job_info ji 
        join cloud_provider_driver.resource_type rt on rt.id = ji."resourceTypeId" 
        join cloud_provider_driver.integration i on i.id = ji."integrationId" 
        where i."orgId" = ${orgId} and rt.name = 'CustomRecommendationGenerationBigQuery' and i."isDeleted" = false 
        and i."provider" = '${CloudProvider.GCP}'
      '''
    )),
    cost as (
      SELECT * FROM EXTERNAL_QUERY(
      '${externalQuery}',
      '''
        select gcau."resourceId" as job_id, gcau.cost AS cost_amount, region, currency from cloud_provider_driver.gcp_cost_and_usage gcau 
        where gcau."usageStartTime" >= (CURRENT_DATE - INTERVAL '${DEFAULT_INTERVAL_DAYS} days') and "orgId" = ${orgId} and gcau."skuId" = '${BIGQUERY_SKU_ID}'
        and gcau.cost > 0
      '''
    ))
    SELECT 
    null as description,
    metrics.job_id as recommendationCloudId,
    'MEDIUM' as priority,
    cost.cost_amount as potentialSaving,
    'ACTIVE' as cloudState,
    job_id.id as jobInfoId, 
    metrics.job_id as resourceDataId,
    cost.region as regionId,
    'COST' as category,
    'ACTIVE' as state,
    'ACCOUNT' as type,
    true as isCustom,
    'BIGQUERY_OPTIMIZATION' as subType,
    cost.currency as currencyUnit,
    metrics.user_email as userEmail
    FROM \`${metricsTable}\` as metrics
    join job_id on metrics.project_id = job_id.project_id and metrics.org_id = job_id.org_id
    join cost on metrics.job_id = cost.job_id
    WHERE 
    query_date >= DATE_SUB(CURRENT_DATE(), INTERVAL ${DEFAULT_INTERVAL_DAYS} DAY) 
    AND total_GB_processed > avg_gb_processed
    AND total_GB_processed > ${BIGQUERY_TOTAL_BYTES_PROCESSED.value}
    AND duration_seconds > ${BIGQUERY_DURATION_SECONDS.value}
    `
    const bigQueryClient = new BigQuery({
      projectId: process.env.BIGQUERY_METRICS_PROJECT,
    })
    return await bigQueryClient.query(query)
  }

  async getCurrentCost(
    orgId: number, 
    resourceData: any, 
    periodDays: number = 90
  ): Promise<number> {
    try {
      const jobInfo = await this.getAnyBigQueryJobInfo(orgId);
      if (!jobInfo) return 0;
  
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - periodDays);
      
      const costData = await this.prisma.$queryRaw<{ amountInUsd: number }[]>`
        SELECT SUM(cd."amountInUsd") as amountInUsd
        FROM cloud_provider_driver.cost_daily cd
        JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
        JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
        WHERE LOWER(cd."cloudId") = LOWER(${resourceData.cloudId || resourceData.resourceId || resourceData.job_id})
          AND cd."startDate" >= ${startDate}
          AND cd."jobInfoId" = ${jobInfo.id}
          AND i."orgId" = ${orgId}
          AND i."provider" = 'GCP'
          AND cd."amountInUsd" > 0
      `;
  
      const totalCost = costData[0]?.amountInUsd ?? 0;
      const monthlyCost = NumberUtils.setPrecision(totalCost * (30 / periodDays), 2);
      
      this.logger.debug({
        describe: 'getCurrentCost',
        orgId,
        cloudId: resourceData.cloudId || resourceData.resourceId || resourceData.job_id,
        totalCost,
        monthlyCost
      });
  
      return monthlyCost;
    } catch (error) {
      this.logger.warn(`Failed to calculate currentCost: ${error.message}`);
      return 0;
    }
  }

  async generateRecommendation() {
    const query = Prisma.sql`
    SELECT o.id from platform_iam."Organization" o 
    where o."isDeleted" = false
    `
    const orgs = await this.prisma.$queryRaw<{ id: number }[]>(query)
    for (const org of orgs) {
      await this.generateRecommendationForOrg(org.id)
    }
  }
}