import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { InstanceTypeMappingType } from '@modules/system/instance-type/types/instance-type'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import _ from 'lodash'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'

@Injectable()
export class UnderutilizedK8sNodeService extends GenerationBase {
  private readonly CAPACITY_BUFFER = 1.2
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_K8S_NODE,
    )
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
          item.thresholdResource.type !== ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_AGE &&
          (item.thresholdResource.type === ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_CPU_UTILIZATION)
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
        case CloudProvider.AWS:
          return variantData?.scalingConfig?.desiredSize || variantData?.instances?.length
        case CloudProvider.AZURE:
          return variantData?.sku?.capacity
        case CloudProvider.GCP:
          return variantData?.currentNodeCount
        default:
          return 1
      }
    } catch (error) {
      console.error('Error getting node capacity:', error)
      return 1
    }
  }
  
  async getAverageCpuUtilization(resourceData: ResourceData): Promise<number> {
    try {
      const observations = await this.prisma.thresholdObservation.findMany({
        where: {
          resourceDataId: resourceData.id,
          thresholdResource: {
            type: ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_CPU_UTILIZATION,
          },
          datetime: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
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

  async getRecommendedNodeCount(resourceData: ResourceData): Promise<number> {
    const currentCapacity = await this.getNodeCapacity(resourceData)
    const avgCpuUtilization = await this.getAverageCpuUtilization(resourceData)

    if (avgCpuUtilization === 0 || currentCapacity === 0) {
      return Math.max(1, currentCapacity - 1)
    }

    const requiredNodes = Math.ceil(
      (currentCapacity * avgCpuUtilization / 100) * this.CAPACITY_BUFFER,
    )

    return Math.max(1, Math.min(requiredNodes, currentCapacity))
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (currentFamily) {
      const currentTotalCost = await this.getCurrentCost(
        orgId,
        resourceData,
        currentFamily,
      )
      const recommendedCapacity = await this.getRecommendedNodeCount(resourceData)

      const pricePerNode = currentFamily.hourlyCost * 24 * 30
      const recommendedTotalCost = pricePerNode * recommendedCapacity

      const totalSaving = currentTotalCost - recommendedTotalCost

      if (totalSaving > 0) {
        return totalSaving
      }
    }

    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    currentFamily?: InstanceTypeMappingType,
  ): Promise<number> {
    const family =
      currentFamily || (await this.getCurrentFamilyType(resourceData))
    if (family) {
      const currentCapacity = await this.getNodeCapacity(resourceData)
      const pricePerNode = family.hourlyCost * 24 * 30
      return pricePerNode * currentCapacity
    }
    return 0
  }

  async getCurrentFamilyType(
    resourceData: ResourceData,
  ): Promise<InstanceTypeMappingType> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    let region = regionId
    const provider = await this.getCloudProvider(resourceData)
    let instanceType
    let operatingSystem
    let tenancy
    let count
    let tier

    switch (provider) {
      case CloudProvider.AWS: {
        instanceType = variant?.InstanceType
        operatingSystem = variant?.PlatformDetails
        tenancy = variant?.Placement?.Tenancy
        break
      }
      case CloudProvider.GCP:
        instanceType = variant?.labels?.['goog-k8s-node-pool-name']
        region = regionId + '-a'
        break
      case CloudProvider.AZURE:
        instanceType = variant?.sku?.name
        count = variant?.sku?.capacity
        tier = variant?.sku?.tier
        break

      default:
        break
    }

    return this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: provider,
        name: instanceType,
        regionId: region,
        operatingSystem: operatingSystem ? operatingSystem : undefined,
        tenancy: tenancy ? tenancy : undefined,
      },
    })
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (currentFamily) {
      const currentCapacity = await this.getNodeCapacity(resourceData)
      const recommendedCapacity = await this.getRecommendedNodeCount(resourceData)
      const resourceName = resourceData.cloudId.split('/').pop() || resourceData.cloudId

      return StringUtils.replaceString(
        'Save ${{cost}}/month by reducing from {{currentNodes}} to {{recommendedNodes}} node(s) ({{instanceType}}) in {{cloudId}}',
        {
          '{{cost}}': potentialSaving.toFixed(2),
          '{{currentNodes}}': currentCapacity.toString(),
          '{{recommendedNodes}}': recommendedCapacity.toString(),
          '{{instanceType}}': currentFamily.name,
          '{{cloudId}}': resourceData.cloudId,
        },
      )
    }
    return ''
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_K8S_NODE
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_K8S_NODE
  }
}
