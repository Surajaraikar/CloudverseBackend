import _ from 'lodash'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { StringUtils } from '@utils'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'

const HOUR_IN_1MONTH = 24 * 30
@Injectable()
export class PurchasePlanningK8S extends GenerationBase {
  constructor() {
    super(
      ThresholdType.PurchasePlanning,
      ThresholdCategoryEnum.PURCHASE_PLANNING_K8S,
    )
  }
  
  async getNodeCapacity(resourceData: ResourceData): Promise<number> {
    try {
      const { variant } = resourceData
      const provider = (resourceData as any)?.jobInfo?.integration?.provider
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

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    let instanceType: string | undefined
    let operatingSystem: string | undefined
    let tenancy: string | undefined
    let count: number | undefined
    let tier: string | undefined

    const provider = (resourceData as any)?.jobInfo?.integration?.provider

    if (provider === 'AWS') {
      instanceType = (variant as any)?.InstanceType
      operatingSystem = (variant as any)?.PlatformDetails
      tenancy = (variant as any)?.Placement?.Tenancy
    } else if (provider === 'AZURE') {
      instanceType = variant?.sku?.name
      count = variant?.sku?.capacity
      tier = variant?.sku?.tier
      operatingSystem = (variant as any)?.storageProfile?.osDisk?.osType
      tenancy = 'default' // Azure doesn't have explicit tenancy
    } else if (provider === 'GCP') {
      instanceType = (variant as any)?.InstanceType
      operatingSystem = (variant as any)?.PlatformDetails
      tenancy = (variant as any)?.Placement?.Tenancy
    } else {
      return 0
    }

    if (instanceType) {
      const currentCost = await this.getCurrentCost(orgId, resourceData)

      const whereClause: any = {
        provider: {
          in: [CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP],
        },
        name: instanceType,
        year: 3,
        ...(regionId && { regionId }),
      }

      if (provider === CloudProvider.AZURE) {
        whereClause.platform = operatingSystem
      }

      let savingPlan: any = null

      if (provider === CloudProvider.AWS) {
        const onDemand = await this.prisma.instanceTypeMapping.findFirst({
          where: {
            provider: {
              in: [CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP],
            },
            name: instanceType,
            regionId: regionId || undefined,
            operatingSystem: operatingSystem || undefined,
            tenancy: tenancy || undefined,
          },
        })

        if (onDemand) {
          const reservedTerms = Object.values(
            (onDemand.variant as any)?.terms?.Reserved || {},
          ) as any[]

          const reserved3yrAllUpfront = reservedTerms.find(
            (t: any) =>
              t.termAttributes?.LeaseContractLength === '3yr' &&
              t.termAttributes?.PurchaseOption === 'All Upfront',
          )

          if (reserved3yrAllUpfront) {
            // upfront cost spread over 3 years
            const upfront = Object.values(
              (reserved3yrAllUpfront as any).priceDimensions || {},
            ).find((pd: any) => pd.unit === 'Quantity') as any

            const upfrontCost = upfront
              ? parseFloat(upfront.pricePerUnit?.USD) / (3 * 365 * 24)
              : 0

            savingPlan = { hourlyCost: upfrontCost }
          }
        }
      } else {
        savingPlan = await this.prisma.reservedInstanceTypeMapping.findFirst({
          where: whereClause,
          orderBy: { hourlyCost: 'asc' },
        })

        if (!savingPlan) {
          savingPlan = await this.prisma.reservedInstanceTypeMapping.findFirst({
            where: {
              provider: { in: [CloudProvider.AWS, CloudProvider.AZURE] },
              name: instanceType,
              year: 3,
            },
            orderBy: { hourlyCost: 'asc' },
          })
        }
      }

      if (savingPlan) {
        const nodeCapacity = await this.getNodeCapacity(resourceData)
        const onDemand3y = currentCost
        const savingPlan3y = savingPlan.hourlyCost * HOUR_IN_1MONTH * nodeCapacity
        const totalSaving = onDemand3y - savingPlan3y
        this.logger.log({
          describe: '_getPotentialSaving_K8S',
          cloudId: resourceData.cloudId,
          regionId,
          instanceType,
          nodeCapacity,
          onDemand3y,
          savingPlan3y,
          totalSaving,
        })

        return totalSaving
      }
    }

    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    let instanceType: string | undefined
    let operatingSystem: string | undefined
    let tenancy: string | undefined

    const provider = (resourceData as any)?.jobInfo?.integration?.provider

    if (provider === 'AWS') {
      instanceType = (variant as any)?.InstanceType
      operatingSystem = (variant as any)?.PlatformDetails
      tenancy = (variant as any)?.Placement?.Tenancy
    } else if (provider === 'AZURE') {
      instanceType = variant?.sku?.name
      operatingSystem = (variant as any)?.storageProfile?.osDisk?.osType
      tenancy = 'default'
    } else if (provider === 'GCP') {
      instanceType = (variant as any)?.InstanceType
      operatingSystem = (variant as any)?.PlatformDetails
      tenancy = (variant as any)?.Placement?.Tenancy
    } else {
      return 0
    }

    if (instanceType) {
      let onDemand = await this.prisma.instanceTypeMapping.findFirst({
        where: {
          provider: {
            in: [CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP],
          },
          name: instanceType,
          regionId: regionId || undefined,
          operatingSystem: operatingSystem || undefined,
          tenancy: tenancy || undefined,
        },
      })

      if (!onDemand) {
        onDemand = await this.prisma.instanceTypeMapping.findFirst({
          where: {
            provider: {
              in: [CloudProvider.AWS, CloudProvider.AZURE, CloudProvider.GCP],
            },
            name: instanceType,
          },
        })
      }

      if (onDemand) {
        const nodeCapacity = await this.getNodeCapacity(resourceData)
        return onDemand.hourlyCost * HOUR_IN_1MONTH * nodeCapacity
      }
    }
    return 0
  }


  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.PURCHASE_PLANNING_K8S
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.PURCHASE_PLANNING_K8S) {
      const setting = await this.getSetting()
      const RISetting = setting[ThresholdCategoryEnum.PURCHASE_PLANNING_K8S]
      if (RISetting.length) {
        const age = RISetting.find(
          (item) => item.thresholdResource.type == ThresholdResourceEnum.PURCHASE_PLANNING_K8S_AGE,
        )
        if (age) {
          return age.value
        }
      }
    }
    return category.period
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
          item.thresholdResource.type !== ThresholdResourceEnum.PURCHASE_PLANNING_K8S_AGE &&
          (item.thresholdResource.type === ThresholdResourceEnum.PURCHASE_PLANNING_K8S_CPU_UTILIZATION)
      )
      return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
    } catch (error) {
      console.error('Error filtering RI rules:', error)
      return []
    }
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const { variant } = resourceData
    const provider = (resourceData as any)?.jobInfo?.integration?.provider
    const nodeCapacity = await this.getNodeCapacity(resourceData)
    const resourceName = resourceData.cloudId.split('/').pop() || resourceData.cloudId
  
    let instanceType = ''
    if (provider === 'AWS') {
      instanceType = (variant as any)?.InstanceType
    } else if (provider === 'AZURE') {
      instanceType = (variant as any)?.sku?.name
    } else if (provider === 'GCP') {
      instanceType = (variant as any)?.InstanceType
    }
  
    return StringUtils.replaceString(
      'Save ${{cost}}/month by purchasing 3-year reservation for {{capacity}} node(s) ({{instanceType}}) in {{cloudId}}',
      {
        '{{cost}}': potentialSaving.toFixed(2),
        '{{capacity}}': nodeCapacity.toString(),
        '{{instanceType}}': instanceType,
        '{{cloudId}}': resourceData.cloudId,
      },
    )
  }  

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.PURCHASE_PLANNING_K8S
  }
}
