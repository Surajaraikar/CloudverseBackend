import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'


const WAREHOUSE_SIZE_HOURLY_COST: Record<string, number> = {
  XSMALL: 1,
  SMALL: 2,
  MEDIUM: 4,
  LARGE: 8,
  XLARGE: 16,
  XXLARGE: 32,
}

@Injectable()
export class IdleSnowflakeWarehouse extends GenerationBase {
  constructor() {
    super(
      ThresholdType.IdlePaaS,
      ThresholdCategoryEnum.IDLE_SNOWFLAKE_WAREHOUSE,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const usage = await this.getIdleUsageWithCost(resourceData)

    this.logger.log({
      describe: 'IdleSFWH:getIdleUsage',
      resourceDataId: resourceData.id,
      cloudId: resourceData.cloudId,
      usage,
    })

    if (!usage) return 0

    // idle_seconds * warehouse_cost_per_sec  →  hourlyCost * (idleSeconds/3600)
    const idleCostPerMonth =
      usage.hourlyCost *
      (usage.avgIdleSecondsPerDay / 3600) *
      usage.idleDaysPerMonth

    this.logger.log({
      describe: 'IdleSFWH:pricing',
      resourceDataId: resourceData.id,
      avgIdleSecondsPerDay: usage.avgIdleSecondsPerDay,
      idleDaysPerMonth: usage.idleDaysPerMonth,
      hourlyCost: usage.hourlyCost,
      idleCostPerMonth,
    })

    return idleCostPerMonth > 0
      ? Math.round(idleCostPerMonth * 100) / 100
      : 0
  }

  private async getIdleUsageWithCost(resourceData: ResourceData) {
    const idleResource = await this.prisma.thresholdResource.findFirst({
      where: {
        type: ThresholdResourceEnum.IDLE_SF_WAREHOUSE_IDLE_SECONDS,
      },
    })

    if (!idleResource) {
      this.logger.warn({
        describe: 'IdleSFWH:no_threshold_resource',
        resourceDataId: resourceData.id,
      })
      return null
    }

    const observations = await this.prisma.thresholdObservation.findMany({
      where: {
        resourceDataId: resourceData.id,
        thresholdResourceId: idleResource.id,
      },
    })

    if (!observations.length) {
      this.logger.warn({
        describe: 'IdleSFWH:no_observations',
        resourceDataId: resourceData.id,
      })
      return null
    }

    const sumIdleSeconds = observations.reduce(
      (sum, o) => sum + Number(o.value),
      0,
    )
    const avgIdleSecondsPerDay = sumIdleSeconds / observations.length

    const v: any =
      typeof resourceData.variant === 'string'
        ? JSON.parse(resourceData.variant)
        : resourceData.variant

    const size =
      v?.size ??
      v?.warehouse_size ??
      'MEDIUM'

    const hourlyCost =
      WAREHOUSE_SIZE_HOURLY_COST[size] ?? WAREHOUSE_SIZE_HOURLY_COST.MEDIUM

    const idleDaysPerMonth = 30

    return {
      size,
      hourlyCost,
      avgIdleSecondsPerDay,
      idleDaysPerMonth,
    }
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const title =
      BASED_RULE_TITLE[
        ThresholdCategoryEnum.IDLE_SNOWFLAKE_WAREHOUSE
      ].RUNNING

    return StringUtils.replaceString(title, {
      '{{cost}}': `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
    })
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.IDLE_SNOWFLAKE_WAREHOUSE
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_SNOWFLAKE_WAREHOUSE
  }
}