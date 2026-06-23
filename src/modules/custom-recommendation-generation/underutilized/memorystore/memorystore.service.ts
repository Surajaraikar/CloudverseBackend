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
export class UnderutilizedMemorystoreService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_MEMORYSTORE,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { variant }: { variant: any } = resourceData
    const capacityGb = variant?.memorySizeGb || 0

    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (currentFamily) {
      const downStepFamily = await this.getDownsizingType(
        resourceData,
        currentFamily,
      )
      if (downStepFamily) {
        // GCP Memorystore pricing is per GB-hour
        const currentPricing = currentFamily.hourlyCost * capacityGb * AWS_HOURS_IN_MONTH
        const downStepPricing = downStepFamily.hourlyCost * downStepFamily.memory * AWS_HOURS_IN_MONTH
        const saving = currentPricing - downStepPricing
        if (saving > 0) {
          return saving
        }
      }
    }

    return 0
  }

  async getCurrentFamilyType(
    resourceData: ResourceData,
  ): Promise<InstanceTypeMappingType> {
    const { variant, regionId }: { variant: any; regionId: string } = resourceData
    const region = regionId
    const provider = await this.getCloudProvider(resourceData)
    
    const memorystoreVariant = variant as { tier?: string; memorySizeGb?: number }
    
    const tier = memorystoreVariant?.tier
    const memorySizeGb = memorystoreVariant?.memorySizeGb
    
    if (!tier || !memorySizeGb) {
      this.logger.warn(
        `Missing tier or memorySizeGb for Memorystore resource ${resourceData.cloudId}`,
      )
      return null
    }
    
    const instanceType = `${tier}_${memorySizeGb}GB`
  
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
    const { variant } = resourceData
    
    const memorystoreVariant = variant as { tier?: string }
    const tier = memorystoreVariant?.tier
    
    if (!tier) {
      return null
    }
    
    const downStepQuery = `
      select * from cloud_provider_driver.instance_type_mapping itm
      where itm."provider" = '${provider}'
      and itm."regionId" = '${currentFamily.regionId}'
      and itm."tier" = '${tier}'
      and itm."memory" < ${currentFamily.memory}
      order by itm.memory desc
      limit 1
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
      
      if (!downStepFamily) {
        return ''
      }
      
      const title =
        BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_MEMORYSTORE]
          .RUNNING
      
      const txt = StringUtils.replaceString(title, {
        '{{cost}}': `$${potentialSaving.toFixed(2)} / Month`,
        '{{cloudId}}': resourceData.cloudId,
        '{{familyType}}': downStepFamily.name,
      })

      return txt
    }
    
    return ''
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_MEMORYSTORE
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_MEMORYSTORE
  }
}