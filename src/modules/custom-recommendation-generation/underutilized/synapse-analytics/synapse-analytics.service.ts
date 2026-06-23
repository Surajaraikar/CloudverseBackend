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
export class UnderutilizedSynapseAnalyticsService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS,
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
        const downStepPricing = downStepFamily.hourlyCost * AZURE_HOURS_IN_MONTH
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
    const family =
      currentFamily || (await this.getCurrentFamilyType(resourceData))

    if (family) {
      return family.hourlyCost * AZURE_HOURS_IN_MONTH
    }
    return 0
  }

  async getCurrentFamilyType(
    resourceData: ResourceData,
  ): Promise<InstanceTypeMappingType> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    const provider = await this.getCloudProvider(resourceData)

    const dwuLevel =
      (variant as any)?.sku?.name ||
      (variant as any)?.ServiceObjective ||
      (variant as any)?.DWU

    const region = regionId

    return this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: provider,
        name: dwuLevel,
        regionId: region,
      },
    })
  }

  async getDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType> {
    const provider = await this.getCloudProvider(resourceData)

    const currentDwuMatch = currentFamily.name.match(/DW(\d+)c?/)
    const currentDwuNumber = currentDwuMatch ? parseInt(currentDwuMatch[1]) : 0

    if (!currentDwuNumber) {
      return null
    }

    const downStepQuery = `
      select * from cloud_provider_driver.instance_type_mapping itm
      where itm."provider" = '${provider}'
      and itm."regionId" = '${currentFamily.regionId}'
      and itm."name" like 'DW%c'
      and
      (
        CAST(REGEXP_REPLACE(itm."name", 'DW(\\d+)c?', '\\1') AS INTEGER) < ${currentDwuNumber}
      )
      order by CAST(REGEXP_REPLACE(itm."name", 'DW(\\d+)c?', '\\1') AS INTEGER) desc
    `
    const downStepFamily = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<any>(downStepQuery)
    if (downStepFamily?.length) {
      return downStepFamily[0] as InstanceTypeMappingType
    }
    return null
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
      const title =
        BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS]
          .RUNNING
      const txt = StringUtils.replaceString(title, {
        '{{cost}}': `$${potentialSaving} / Month`,
        '{{cloudId}}': resourceData.cloudId,
        '{{familyType}}': downStepFamily.name,
      })

      return txt
    }
    return ''
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_SYNAPSE_ANALYTICS
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_SYNAPSE_ANALYTICS
  }
}