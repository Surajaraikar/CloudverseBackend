// underutilized-sf-warehouse.service.ts
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'

const WAREHOUSE_SIZE_ORDER = [
  'XSMALL',
  'SMALL',
  'MEDIUM',
  'LARGE',
  'XLARGE',
  'XXLARGE',
]

const WAREHOUSE_SIZE_HOURLY_COST: Record<string, number> = {
  XSMALL: 1,
  SMALL: 2,
  MEDIUM: 4,
  LARGE: 8,
  XLARGE: 16,
  XXLARGE: 32,
}

@Injectable()
export class UnderutilizedSnowflakeWarehouseService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_SNOWFLAKE_WAREHOUSE,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const usageWithCostAndDownsizing =
      await this.getUsageWithCostAndDownsizing(resourceData)

    this.logger.log({
      describe: 'UnderutilizedSFWH:getUsageWithCostAndDownsizing',
      resourceDataId: resourceData.id,
      cloudId: resourceData.cloudId,
      usageWithCostAndDownsizing,
    })

    if (usageWithCostAndDownsizing) {
      const currentPricing = await this.getCurrentCost(
        orgId,
        resourceData,
        usageWithCostAndDownsizing,
      )

      const downstepPricing =
        usageWithCostAndDownsizing.size.downsizedHourlyCost *
        usageWithCostAndDownsizing.size.avgActiveHoursPerMonth

      const saving = currentPricing - downstepPricing

      this.logger.log({
        describe: 'UnderutilizedSFWH:pricing',
        resourceDataId: resourceData.id,
        currentPricing,
        downstepPricing,
        saving,
      })

      return saving > 0 ? Math.round(saving * 100) / 100 : 0
    }

    this.logger.warn({
      describe: 'UnderutilizedSFWH:no_usageWithCostAndDownsizing',
      resourceDataId: resourceData.id,
    })
    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    usageWithCostAndDownsizing?: any,
  ): Promise<number> {
    const usageType =
      usageWithCostAndDownsizing ||
      (await this.getUsageWithCostAndDownsizing(resourceData))

    if (usageType) {
      const currentCost =
        usageType.size.currentHourlyCost *
        usageType.size.avgActiveHoursPerMonth
      return currentCost
    }
    return 0
  }

  async getUsageWithCostAndDownsizing(resourceData: ResourceData) {
    const usageWithCost = await this.getUsageWithCost(resourceData)
    if (!usageWithCost) return null

    const currentIndex = WAREHOUSE_SIZE_ORDER.indexOf(
      usageWithCost.size.currentSize,
    )
    if (currentIndex <= 0) return null // already at smallest

    const downsizedSize = WAREHOUSE_SIZE_ORDER[currentIndex - 1]
    const downsizedHourlyCost = WAREHOUSE_SIZE_HOURLY_COST[downsizedSize]

    return {
      size: {
        ...usageWithCost.size,
        downsizedSize,
        downsizedHourlyCost,
      },
    }
  }

  async getUsageType(resourceData: ResourceData) {
    const v: any =
      typeof resourceData.variant === 'string'
        ? JSON.parse(resourceData.variant)
        : resourceData.variant

    const currentSize =
      v?.size ??
      v?.warehouse_size ?? // your ingestion mapping
      'MEDIUM'

    const avgActiveHoursPerMonth =
      v?.avgActiveHoursPerMonth ??
      v?.avg_active_hours_month ??
      720 // default 30*24

    return {
      size: {
        name: 'Snowflake-Warehouse-Size',
        unit: 'HOURS',
        currentSize,
        avgActiveHoursPerMonth,
      },
    }
  }

  async getUsageWithCost(resourceData: ResourceData): Promise<any | null> {
    const usageType = await this.getUsageType(resourceData)
    if (!usageType) return null

    const currentHourlyCost =
      WAREHOUSE_SIZE_HOURLY_COST[usageType.size.currentSize] ??
      WAREHOUSE_SIZE_HOURLY_COST.MEDIUM

    return {
      size: {
        ...usageType.size,
        currentHourlyCost,
      },
    }
  }

  private getProvider(resourceData: ResourceData): CloudProvider {
    // logical provider for reporting; warehouses themselves are Snowflake
    return CloudProvider.AWS
  }

  private getProviderHoursInMonth(resourceData: ResourceData): number {
    return 730
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const usageWithCostAndDownsizing =
      await this.getUsageWithCostAndDownsizing(resourceData)

    const title =
      BASED_RULE_TITLE[
        ThresholdCategoryEnum.UNDERUTILIZED_SNOWFLAKE_WAREHOUSE
      ].RUNNING

    return StringUtils.replaceString(title, {
      '{{cost}}': `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
      '{{fromSize}}': usageWithCostAndDownsizing?.size?.currentSize || '',
      '{{toSize}}': usageWithCostAndDownsizing?.size?.downsizedSize || '',
    })
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_SNOWFLAKE_WAREHOUSE
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_SNOWFLAKE_WAREHOUSE
  }
}