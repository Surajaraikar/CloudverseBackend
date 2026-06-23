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
import { AWS_HOURS_IN_MONTH } from '@common/constants/threshold.constant'

@Injectable()
export class UnderutilizedRedshiftService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_REDSHIFT,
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
        const downStepPricing = downStepFamily.hourlyCost * AWS_HOURS_IN_MONTH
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
      return family.hourlyCost * AWS_HOURS_IN_MONTH
    }
    return 0
  }

  async getCurrentFamilyType(
    resourceData: ResourceData,
  ): Promise<InstanceTypeMappingType> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData
    const provider = await this.getCloudProvider(resourceData)

    const nodeType = (variant as any)?.NodeType
    const region = regionId

    return this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: provider,
        name: nodeType,
        regionId: region,
      },
    })
  }

  async getDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType> {
    const provider = await this.getCloudProvider(resourceData)
    let prefixType
    prefixType = currentFamily.name.split('.')[0]
    prefixType += '.'

    const downStepQuery = `
      select * from cloud_provider_driver.instance_type_mapping itm
      where itm."provider" = '${provider}'
      and itm."regionId" = '${currentFamily.regionId}'
      ${prefixType ? `and itm."name" like '${prefixType}%'` : ''}
      and
      (
        itm."cpu" < ${currentFamily.cpu}
      )
      order by itm.cpu desc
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
        BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_REDSHIFT].RUNNING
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
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_REDSHIFT
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_REDSHIFT
  }
}
