import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { InstanceTypeMappingType } from '@modules/system/instance-type/types/instance-type'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'

@Injectable()
export class UnderutilizedVMService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedIaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_VM,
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
        const downStepPricing = downStepFamily.hourlyCost * 24 * 30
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
      return family.hourlyCost * 24 * 30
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
    switch (provider) {
      case CloudProvider.AWS: {
        instanceType = variant?.InstanceType
        operatingSystem = variant?.PlatformDetails
        tenancy = variant?.Placement?.Tenancy
        break
      }
      case CloudProvider.GCP:
        instanceType = variant?.machineType?.split('/').pop()
        region = regionId + '-a'
        break
      case CloudProvider.AZURE:
        instanceType = variant?.vmHardwareInfo?.name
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

  async getDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType> {
    const provider = await this.getCloudProvider(resourceData)
    let prefixType, suffixType, confidentialExclusion
    switch (provider) {
      case CloudProvider.AWS: {
        prefixType = currentFamily.name.split('.')[0]
        prefixType += '.'
        confidentialExclusion = `
        and itm."name" not like '%.enclave%'
        and itm."name" not like '%.metal'
        and itm."name" not like '%confidential%'
      `
        break
      }
      case CloudProvider.GCP: {
        const arrName = currentFamily.name.split('-')
        arrName.pop()
        prefixType = arrName.join('-')
        confidentialExclusion = `
        and itm."name" not like '%confidential%'
        and itm."name" not like '%shielded%'
        and itm."name" not like '%-sole-tenant%'
      `
        break
      }
      case CloudProvider.AZURE: {
        const arrName = currentFamily.name.split('_')
        let nameLvl1 = arrName[1]
        if (nameLvl1.indexOf('-') > -1) {
          const arrNameLvl1 = nameLvl1.split('-')
          let nameLvl2 = arrNameLvl1.shift()
          nameLvl2 = nameLvl2.replace(/\d+/g, '|')
          arrNameLvl1.unshift(nameLvl2)
          nameLvl1 = arrNameLvl1.join('-')
        } else {
          nameLvl1 = nameLvl1.replace(/\d+/g, '|')
        }
        arrName[1] = nameLvl1
        const type = arrName.join('_')
        const separateType = type.split('|')
        prefixType = separateType[0]
        suffixType = separateType[1]
        confidentialExclusion = `
          and itm."name" not like 'Standard_DC%'
          and itm."name" not like 'Standard_ECa%'
          and itm."name" not like 'Standard_ECe%'
        `
        break
      }

      default:
        break
    }
    const downStepQuery = `
      select * from cloud_provider_driver.instance_type_mapping itm
      where itm."provider" = '${provider}'
      and itm."regionId" = '${currentFamily.regionId}'
      ${prefixType ? `and itm."name" like '${prefixType}%'` : ''}
      ${suffixType ? `and itm."name" like '%${suffixType}'` : ''}
      ${confidentialExclusion}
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
      const title =
        BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_VM].RUNNING
      const txt = `Rightsize ${resourceData.cloudId} from ${currentFamily.name} (${currentFamily.cpu} vCPUs, ${currentFamily.memory}GB RAM) to ${downStepFamily.name} (${downStepFamily.cpu} vCPUs, ${downStepFamily.memory}GB RAM) to save $${potentialSaving.toFixed(2)}/month`
      
      return txt
    }
    return ''
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_VM
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_VM
  }
}
