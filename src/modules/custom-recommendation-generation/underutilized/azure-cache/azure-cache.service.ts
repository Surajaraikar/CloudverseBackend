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
import { AZURE_HOURS_IN_MONTH } from '@common/constants/threshold.constant'

@Injectable()
export class UnderutilizedAzureCacheService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_AZURE_CACHE,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (currentFamily) {
      const downStepFamily = await this.getDownsizingType(
        resourceData,
        currentFamily,
      )
      if (downStepFamily) {
        const currentPricing = await this.getCurrentCost(
          orgId,
          resourceData,
          currentFamily,
        )
        const { variant }: { variant: any } = resourceData
        const shardCount = variant?.ShardCount || 1
        const downStepPricing =
          downStepFamily.hourlyCost * AZURE_HOURS_IN_MONTH * shardCount
        const saving = currentPricing - downStepPricing
        if (saving > 0) {
          return saving
        }
      }
    }

    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    currentFamily?: InstanceTypeMappingType,
  ): Promise<number> {
    const { variant }: { variant: any } = resourceData
    const shardCount = variant?.ShardCount || 1

    const family =
      currentFamily || (await this.getCurrentFamilyType(resourceData))

    if (family) {
      return family.hourlyCost * AZURE_HOURS_IN_MONTH * shardCount
    }
    return 0
  }

  async getCurrentFamilyType(
    resourceData: ResourceData,
  ): Promise<InstanceTypeMappingType> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    const region = regionId
    const provider = await this.getCloudProvider(resourceData)
    
    // Azure Cache SKU format: e.g., "Standard_C1", "Premium_P1", "Basic_C0"
    const instanceType = variant?.Sku?.Name || variant?.SkuName

    return this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: provider,
        name: instanceType,
        regionId: region,
      },
    })
  }

  async getDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType> {
    const provider = await this.getCloudProvider(resourceData)
    let prefixType, suffixType
    
    // Azure Cache tiers use underscore separator: Standard_C1, Premium_P1
    // Extract tier prefix (e.g., "Standard" from "Standard_C1")
    const nameParts = currentFamily.name.split('_')
    if (nameParts.length > 1) {
      prefixType = nameParts[0] + '_'
    }

    const downStepQuery = `
      select * from cloud_provider_driver.instance_type_mapping itm
      where itm."provider" = '${provider}'
      and itm."regionId" = '${currentFamily.regionId}'
      ${prefixType ? `and itm."name" like '${prefixType}%'` : ''}
      ${suffixType ? `and itm."name" like '%${suffixType}'` : ''}
      and
      (
        itm."cpu" < ${currentFamily.cpu}
        or
        itm."memory" < ${currentFamily.memory}
      )
      order by itm.cpu desc, itm.memory desc
      limit 1
    `
    const downStepFamily = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<any>(downStepQuery)
    if (downStepFamily?.length) {
      return downStepFamily[0] as InstanceTypeMappingType
    }
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (currentFamily) {
      const downStepFamily = await this.getDownsizingType(
        resourceData,
        currentFamily,
      )
      if (downStepFamily) {
        const title =
          BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_AZURE_CACHE]
            .RUNNING
        const txt = StringUtils.replaceString(title, {
          '{{cost}}': `$${potentialSaving} / Month`,
          '{{cloudId}}': resourceData.cloudId,
          '{{familyType}}': downStepFamily.name,
        })

        return txt
      }
    }
    return ''
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_AZURE_CACHE
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_AZURE_CACHE
  }
}