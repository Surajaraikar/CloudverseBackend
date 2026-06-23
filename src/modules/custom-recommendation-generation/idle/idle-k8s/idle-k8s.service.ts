import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Inject, Injectable } from '@nestjs/common'
import {
  CloudProvider,
  RecommendationState,
  RecommendationType,
  ResourceData,
  ResourceStateObservation,
} from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { StateObservationService } from '@modules/cloud-resources/state-observations/state-observations.service'
import moment from 'moment'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import _ from 'lodash'
import { StringUtils } from '@utils'

@Injectable()
export class IdleK8s extends GenerationBase {
  @Inject()
  private stateObservation: StateObservationService

  constructor() {
    super(ThresholdType.Idle, ThresholdCategoryEnum.IDLE_K8S)
  }

  async checkReplicate(resourceData: ResourceData) {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: {
        resourceDataId: resourceData.id,
        isDeleted: false,
        type: RecommendationType.ASSET,
        state: {
          notIn: [
            RecommendationState.DISMISSED,
            RecommendationState.IMPLEMENTED,
            RecommendationState.ERROR_PRONE,
          ],
        },
        AND: {
          OR: [
            {
              jobInfo: {
                resourceType: {
                  name: ResourceTypeEnum.IDLE_K8S_RECOMMENDER,
                },
              },
            },
            {
              subType: CustomRecommendationSubTypeEnum.IDLE_K8S,
            },
          ],
        },
      },
    })

    if (recommendation) {
      return false
    }

    return true
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    const state = resourceData.resourceState
    switch (state) {
      case ResourceDataState.RUNNING:
        return RECOMMENDATION_ACTION_ENUM.STOP
      case ResourceDataState.STOPPED:
        return RECOMMENDATION_ACTION_ENUM.DELETE
      default:
        return ''
    }
  }

  async validateBasedRule(resourceData: ResourceData): Promise<boolean> {
    const cloudProvider = await this.getCloudProvider(resourceData)
    const resourceId = resourceData.id
    const lastState: ResourceStateObservation =
      await this.stateObservation.findLastState(resourceId)
    if (lastState) {
      if (lastState.toState == ResourceDataState.STOPPED) {
        const today = moment()
        const lastStateDate = moment(lastState.datetime)
        const diffDays = today.diff(lastStateDate, 'days')
        const category = await this.prisma.thresholdCategory.findFirst({
          where: {
            type: this.category,
          },
        })
        return diffDays >= category.period
      }
    }
    return super.validateBasedRule(resourceData)
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    try {
      // Only include CPU and Network rules for RI recommendations
      const rules = setting.filter(
        (item) =>
          item.thresholdResource.status &&
          item.thresholdResource.type !== ThresholdResourceEnum.IDLE_K8S_AGE &&
          item.thresholdResource.type === ThresholdResourceEnum.IDLE_K8S_CPU_UTILIZATION,
      )
      return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
    } catch (error) {
      console.error('Error filtering Idle rules:', error)
      return []
    }
  }

  async getNodeCapacity(resourceData: ResourceData): Promise<number> {
    try {
      const { variant } = resourceData
      const provider = await this.getCloudProvider(resourceData)

      const variantData = variant as any

      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variantData?.scalingConfig?.desiredSize ||
            variantData?.instances?.length ||
            variantData?.nodeCount
          )
        }

        case CloudProvider.AZURE: {
          return variantData?.sku?.capacity
        }

        case CloudProvider.GCP: {
          return variantData?.currentNodeCount
        }

        default:
          return 1
      }
    } catch (error) {
      console.error('Error getting node capacity:', error)
      return 1
    }
  }

  async getK8sClusterPattern(resourceData: ResourceData): Promise<string> {
    const { cloudId } = resourceData
    const provider = await this.getCloudProvider(resourceData)

    switch (provider) {
      case CloudProvider.AZURE: {
        const vmssPath = cloudId.split('/virtualMachines/')[0]
        return `${vmssPath}%`
      }

      case CloudProvider.GCP: {
        return `%${cloudId}%`
      }

      case CloudProvider.AWS: {
        const clusterMatch = cloudId.match(/cluster\/([^\/]+)/)
        if (clusterMatch) {
          return `%cluster/${clusterMatch[1]}%`
        }
        return `%${cloudId}%`
      }

      default:
        return `%${cloudId}%`
    }
  }

  async getK8sClusterAverageDailyCost(
    resourceData: ResourceData,
  ): Promise<number> {
    try {
      const pattern = await this.getK8sClusterPattern(resourceData)
      const orgId = (resourceData as any)?.jobInfo?.integration?.orgId

      const query = `
        SELECT AVG(daily_total_cost) as avg_daily_cost
        FROM (
          SELECT 
            DATE(cd."startDate") as cost_date,
            SUM(cd.amount) as daily_total_cost
          FROM cloud_provider_driver.cost_daily cd
          WHERE cd."cloudId" LIKE $1
            AND cd."jobInfoId" IN (
              SELECT ji.id 
              FROM cloud_provider_driver.job_info ji
              JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
              WHERE i."orgId" = $2
            )
            AND cd."startDate" >= NOW() - INTERVAL '90 days'
          GROUP BY DATE(cd."startDate")
        ) as daily_costs
      `

      const result = await this.prisma.$queryRawUnsafe<any[]>(
        query,
        pattern,
        orgId,
      )

      const avgDailyCost = result[0]?.avg_daily_cost || 0

      this.logger.log({
        describe: 'getK8sClusterAverageDailyCost',
        cloudId: resourceData.cloudId,
        pattern,
        orgId,
        avgDailyCost,
      })

      return Number(avgDailyCost)
    } catch (error) {
      console.error('Error calculating K8s cluster average daily cost:', error)
      return 0
    }
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    try {
      const avgDailyCost =
        await this.getK8sClusterAverageDailyCost(resourceData)

      const monthlyClusterCost = avgDailyCost * 30

      const totalCapacity = await this.getNodeCapacity(resourceData)

      const nodesToShutdown = Math.max(0, totalCapacity - 1)

      const costPerNode =
        totalCapacity > 0 ? monthlyClusterCost / totalCapacity : 0

      const potentialSaving = costPerNode * nodesToShutdown

      this.logger.log({
        describe: 'getPotentialSaving_IdleK8s',
        cloudId: resourceData.cloudId,
        avgDailyCost,
        monthlyClusterCost,
        totalCapacity,
        nodesToKeep: 1,
        nodesToShutdown,
        costPerNode,
        potentialSaving,
        calculation: `Keep 1 node, shutdown ${nodesToShutdown} nodes: ${nodesToShutdown} × $${costPerNode.toFixed(2)} = $${potentialSaving.toFixed(2)}/month`,
      })

      return potentialSaving
    } catch (error) {
      console.error('Error calculating potential savings:', error)
      return 0
    }
  }

  async getAverageCpuUtilization(resourceData: ResourceData): Promise<number> {
    try {
      const observations = await this.prisma.thresholdObservation.findMany({
        where: {
          resourceDataId: resourceData.id,
          thresholdResource: {
            type: ThresholdResourceEnum.IDLE_K8S_CPU_UTILIZATION,
          },
          datetime: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
        select: {
          value: true,
        },
      })

      if (observations.length === 0) {
        return 0
      }

      const sum = observations.reduce((acc, obs) => acc + Number(obs.value), 0)
      return sum / observations.length
    } catch (error) {
      console.error('Error getting CPU utilization:', error)
      return 0
    }
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    try {
      const totalCapacity = await this.getNodeCapacity(resourceData)
      const nodesToShutdown = Math.max(0, totalCapacity - 1)
      const state = resourceData.resourceState
      const action =
        state === ResourceDataState.RUNNING ? 'stopping' : 'deleting'
      const resourceName =
        resourceData.cloudId.split('/').pop() || resourceData.cloudId

      return StringUtils.replaceString(
        'Save ${{cost}}/month by {{action}} {{nodesToShutdown}} of {{totalCapacity}} node(s) in {{cloudId}}',
        {
          '{{cost}}': potentialSaving.toFixed(2),
          '{{action}}': action,
          '{{nodesToShutdown}}': nodesToShutdown.toString(),
          '{{totalCapacity}}': totalCapacity.toString(),
          '{{cloudId}}': resourceData.cloudId,
        },
      )
    } catch (error) {
      console.error('Error generating title:', error)
      return ''
    }
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_K8S
  }
}