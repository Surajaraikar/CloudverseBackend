import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'

@Injectable()
export class IdleDatabricksClusterService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.IdlePaaS,
      ThresholdCategoryEnum.IDLE_DATABRICKS_CLUSTER,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const usage = await this.getUsageWithCost(resourceData)

    this.logger.log({
      describe: 'IdleDBX:getUsageWithCost',
      resourceDataId: resourceData.id,
      cloudId: resourceData.cloudId,
      usage,
    })

    if (!usage) {
      this.logger.warn({
        describe: 'IdleDBX:no_usage',
        resourceDataId: resourceData.id,
      })
      return 0
    }

    const { avgIdleMinutesPerDay, clusterHourlyCost, idleDaysPerMonth } =
      usage.idle

    const monthlyIdleMinutes = avgIdleMinutesPerDay * idleDaysPerMonth
    const idleCostPerMonth =
      (monthlyIdleMinutes * clusterHourlyCost) / 60

    this.logger.log({
      describe: 'IdleDBX:pricing',
      resourceDataId: resourceData.id,
      avgIdleMinutesPerDay,
      idleDaysPerMonth,
      clusterHourlyCost,
      idleCostPerMonth,
    })

    return Math.round(idleCostPerMonth * 100) / 100
  }

  async getUsageWithCost(resourceData: ResourceData): Promise<any> {
    const observations = await this.prisma.thresholdObservation.findMany({
      where: {
        resourceDataId: resourceData.id,
        thresholdResourceId: 1766,
        datetime: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        },
      },
    })
  
    if (!observations.length) {
      this.logger.warn({
        describe: 'IdleDBX:no_observations',
        resourceDataId: resourceData.id,
        cloudId: resourceData.cloudId,
      })
      return null
    }
  
    const avgIdleMinutesPerDay = observations.reduce(
      (sum, obs) => sum + Number(obs.value),
      0
    ) / observations.length
  
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    const endDate = new Date()
  
    const costData = await this.prisma.$queryRaw<
      { amountInUsd: number | null }[]
    >`
      SELECT AVG(cd."amountInUsd") as "amountInUsd"
      FROM cloud_provider_driver.cost_daily cd
      JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
      JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
      WHERE LOWER(cd."cloudId") = LOWER(${resourceData.cloudId})
        AND cd."startDate" >= ${startDate}
        AND cd."endDate" <= ${endDate}
        AND i."isDeleted" = false
        AND i."orgId" = ${this.orgId}
    `
  
    const avgDailyCost = costData[0]?.amountInUsd || 0
    const clusterHourlyCost = avgDailyCost / 24
  
    const idleDaysPerMonth = 22
  
    this.logger.log({
      describe: 'IdleDBX:usage_calculated',
      resourceDataId: resourceData.id,
      cloudId: resourceData.cloudId,
      observationCount: observations.length,
      avgIdleMinutesPerDay: Number(avgIdleMinutesPerDay.toFixed(2)),
      avgDailyCost,
      clusterHourlyCost: Number(clusterHourlyCost.toFixed(4)),
      idleDaysPerMonth,
    })
  
    if (clusterHourlyCost <= 0) {
      this.logger.warn({
        describe: 'IdleDBX:no_cost_data',
        resourceDataId: resourceData.id,
        avgDailyCost,
      })
      return null
    }
  
    return {
      idle: {
        name: 'Databricks-Cluster-Idle',
        unit: 'MINUTE',
        avgIdleMinutesPerDay: Number(avgIdleMinutesPerDay.toFixed(2)),
        idleDaysPerMonth,
        clusterHourlyCost: Number(clusterHourlyCost.toFixed(4)),
      },
    }
  }  

  async getTitle(
    resourceData: ResourceData,
    potentialSaving = 0,
  ): Promise<string> {
    const title =
      BASED_RULE_TITLE[
        ThresholdCategoryEnum.IDLE_DATABRICKS_CLUSTER
      ].RUNNING

    return StringUtils.replaceString(title, {
      '{{cost}}': `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
    })
  }

  async getAction(): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.IDLE_DATABRICKS_CLUSTER
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_DATABRICKS_CLUSTER
  }
}