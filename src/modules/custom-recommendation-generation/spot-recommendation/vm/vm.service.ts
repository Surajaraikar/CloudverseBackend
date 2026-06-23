import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable, Logger } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { InstanceTypeMappingType } from '@modules/system/instance-type/types/instance-type'

@Injectable()
export class SpotVMService extends GenerationBase {
  constructor() {
    super(ThresholdType.Spot, ThresholdCategoryEnum.SPOT_VM)
  }
  
  private normalizeTags(provider: CloudProvider, variant: any): Record<string, any> {
    if (!variant || typeof variant !== 'object') return {}
  
    // Azure
    if (variant.tags && !Array.isArray(variant.tags)) {
      return variant.tags
    }
  
    // AWS
    if (provider === CloudProvider.AWS && Array.isArray(variant.Tags)) {
      const obj: Record<string, any> = {}
      for (const t of variant.Tags) {
        if (t && t.Key) obj[t.Key] = t.Value
      }
      return obj
    }
    
    // GCP
    if (provider === CloudProvider.GCP) {
      const obj: Record<string, any> = {}

    if (variant.labels && typeof variant.labels === 'object') {
      Object.assign(obj, variant.labels)
    }

    if (variant.metadata && Array.isArray(variant.metadata.items)) {
      for (const item of variant.metadata.items) {
        if (!item || !item.key) continue
        if (typeof item.value === 'string') {
          obj[item.key] = item.value
        }
      }
    }

    if (variant.tags && Array.isArray(variant.tags.items)) {
      obj.items = variant.tags.items
      const joined = variant.tags.items.join(' ').toLowerCase()
      if (joined.includes('dev')) obj.Environment = 'dev'
      else if (joined.includes('test')) obj.Environment = 'test'
      else if (joined.includes('sandbox')) obj.Environment = 'sandbox'
      else if (joined.includes('prod')) obj.Environment = 'prod'
    }

    const clusterName =
      obj['cluster-name'] ||
      obj['cluster_name'] ||
      (typeof variant.clusterName === 'string' ? variant.clusterName : '')

    if (typeof clusterName === 'string' && !obj.Environment) {
      const cl = clusterName.toLowerCase()
      if (cl.includes('dev')) obj.Environment = 'dev'
      else if (cl.includes('test')) obj.Environment = 'test'
      else if (cl.includes('sandbox')) obj.Environment = 'sandbox'
      else if (cl.includes('prod')) obj.Environment = 'prod'
    }

    return obj
  }
  
    return {}
  }

  async getCurrentFamilyType(
    resourceData: ResourceData,
  ): Promise<InstanceTypeMappingType> {
    const { variant, regionId }: { variant: any; regionId: string } = resourceData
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
      case CloudProvider.GCP: {
        instanceType = variant?.machineType?.split('/').pop()
        region = regionId + '-a'
        break
      }
      case CloudProvider.AZURE: {
        instanceType = variant?.vmHardwareInfo?.name
        break
      }
      default:
        break
    }

    this.logger.debug(`[getCurrentFamilyType] Querying instance type: provider=${provider}, name=${instanceType}, region=${region}`)

    return this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: provider,
        name: instanceType,
        regionId: region,
        operatingSystem: operatingSystem || undefined,
        tenancy: tenancy || undefined,
      },
    })
  }

  async getSpotEligibleType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType | null> {
    const provider = await this.getCloudProvider(resourceData)
  
    let spotExclusionQuery = ''
    switch (provider) {
      case CloudProvider.AWS:
        spotExclusionQuery = `
          and itm."name" not like '%.metal%'
          and itm."name" not like '%.gpu%'
          and itm."name" not like '%.fpga%'
        `
        break
      case CloudProvider.GCP:
        spotExclusionQuery = `
          and itm."name" not like '%confidential%'
          and itm."name" not like '%shielded%'
          and itm."name" not like '%-sole-tenant%'
        `
        break
      case CloudProvider.AZURE:
        spotExclusionQuery = `
          and itm."name" not like 'Standard_DC%'
          and itm."name" not like 'Standard_ECa%'
          and itm."name" not like 'Standard_ECe%'
        `
        break
    }
  
    const query = `
      select * from cloud_provider_driver.instance_type_mapping itm
      where itm."provider" = '${provider}'
        and itm."regionId" = '${currentFamily.regionId}'
        and itm."name" like '${currentFamily.name.split(/[._-]/)[0]}%'
        ${spotExclusionQuery}
        and itm."cpu" = ${currentFamily.cpu}
        and itm."memory" = ${currentFamily.memory}
      order by itm.cpu asc, itm.memory asc
      limit 10
    `
  
    this.logger.debug(`[getSpotEligibleType] Executing query: ${query}`)
  
    const candidates = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<InstanceTypeMappingType[]>(query)
  
    this.logger.debug(
      `[getSpotEligibleType] Found ${candidates.length} candidates.`,
    )
  
    const variant = resourceData.variant as any
    const tags = this.normalizeTags(provider, variant)
    
    const environment = tags.Environment || tags.environment || ''
    const lifespan = tags.Lifespan || tags.lifespan || ''
    
    this.logger.debug(
      `[getSpotEligibleType] Resource tags for ${resourceData.cloudId}: ${JSON.stringify(tags)}`,
    )
    
    const envLower =
      typeof environment === 'string' ? environment.toLowerCase() : ''
    const lifeLower =
      typeof lifespan === 'string' ? lifespan.toLowerCase() : ''
    
    if (['prod', 'production', 'critical'].includes(envLower)) {
      this.logger.debug(
        `[getSpotEligibleType] Excluding due to prod env: ${environment} for ${resourceData.cloudId}`,
      )
      return null
    }
    if (lifeLower === 'permanent') {
      this.logger.debug(
        `[getSpotEligibleType] Excluding due to permanent lifespan for ${resourceData.cloudId}`,
      )
      return null
    }
    
    if (
      ['dev', 'test', 'sandbox', 'development'].includes(envLower) ||  // added 'development' for AWS
      ['temporary', 'ephemeral'].includes(lifeLower)
    ) {
      const chosen = candidates[0] ?? null
      if (chosen) {
        this.logger.debug(
          `[getSpotEligibleType] Eligible by resource tags; choosing candidate ${chosen.name} for ${resourceData.cloudId}`,
        )
      } else {
        this.logger.debug(
          `[getSpotEligibleType] Eligible by tags but no candidate families returned for ${resourceData.cloudId}`,
        )
      }
      return chosen
    }
    
    this.logger.debug(
      `[getSpotEligibleType] Not eligible by resource tags: ${JSON.stringify(
        tags,
      )} for ${resourceData.cloudId}`,
    )
    return null    
  }  
  
  private async getAzureSpotPrice(
    vmName: string,
    regionId: string,
    os: 'linux' | 'windows',
  ): Promise<number | null> {
    const rows = await this.prisma.$queryRawUnsafe<
      { linuxPrice: number | null; windowsPrice: number | null }[]
    >(`
      select "linuxPrice","windowsPrice"
      from cloud_provider_driver.export_azure_vm_prices
      where "vmName" = '${vmName}'
        and "regionId" = '${regionId}'
        and "tier" = 'Spot'
        and "paymentType" = 'pay-as-you-go'
      limit 1
    `)
  
    if (!rows.length) return null
    const row = rows[0]
    return (os === 'windows' ? row.windowsPrice : row.linuxPrice) ?? null
  }
  
  private async getAwsSpotPrice(
    instanceType: string,
    region: string,
    os: string,
  ): Promise<number | null> {
    const rows = await this.prisma.$queryRawUnsafe<
      { spotMinPrice: number | null; spotMaxPrice: number | null }[]
    >(`
      select "spotMinPrice","spotMaxPrice"
      from cloud_provider_driver.export_aws_ec2_prices
      where "instanceType" = '${instanceType}'
        and "region" = '${region}'
        and "operatingSystem" = '${os}'
      order by "createdDateTime" desc
      limit 1
    `)
  
    if (!rows.length) return null
    const row = rows[0]
    return row.spotMinPrice ?? row.spotMaxPrice ?? null
  }
  
  private async getGcpSpotPrice(
    instanceType: string,
    region: string,
    os: string,
  ): Promise<number | null> {
    const rows = await this.prisma.$queryRawUnsafe<
      { priceSpot: number | null }[]
    >(`
      select "priceSpot"
      from cloud_provider_driver.export_gcp_compute_prices
      where "instanceType" = '${instanceType}'
        and "region" = '${region}'
        and "operatingSystem" = '${os}'
      order by "createdDateTime" desc
      limit 1
    `)
  
    if (!rows.length) return null
    return rows[0].priceSpot ?? null
  }  

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (!currentFamily) {
      this.logger.debug(
        `[getPotentialSaving] No current instance type found for: ${resourceData.cloudId}`,
      )
      return 0
    }
  
    const provider = await this.getCloudProvider(resourceData)
  
    const spotFamily = await this.getSpotEligibleType(resourceData, currentFamily)
    if (!spotFamily) {
      this.logger.debug(
        `[getPotentialSaving] No spot eligible type found for: ${resourceData.cloudId}`,
      )
      return 0
    }
  
    const currentCost = currentFamily.hourlyCost * 24 * 30
  
    const osString = (currentFamily.operatingSystem || '').toLowerCase()
    const osFlag: 'linux' | 'windows' =
      osString.includes('windows') ? 'windows' : 'linux'
  
    let spotHourly: number | null = null
  
    if (provider === CloudProvider.AZURE) {
      spotHourly = await this.getAzureSpotPrice(
        spotFamily.name,
        spotFamily.regionId,
        osFlag,
      )
    } else if (provider === CloudProvider.AWS) {
      spotHourly = await this.getAwsSpotPrice(
        spotFamily.name,
        spotFamily.regionId,
        osFlag === 'windows' ? 'Windows' : 'Linux',
      )
    } else if (provider === CloudProvider.GCP) {
      spotHourly = await this.getGcpSpotPrice(
        spotFamily.name,
        spotFamily.regionId,
        osFlag === 'windows' ? 'Windows' : 'Linux',
      )
    } else {
      spotHourly = spotFamily.hourlyCost
    }
  
    if (spotHourly == null) {
      this.logger.debug(
        `[getPotentialSaving] No spot price found for: ${resourceData.cloudId}`,
      )
      return 0
    }
  
    const spotCost = spotHourly * 24 * 30
    const saving = currentCost - spotCost
  
    this.logger.debug(
      `[getPotentialSaving] Current: $${currentCost}, Spot: $${spotCost}, Saving: $${saving} for ${resourceData.cloudId}`,
    )
  
    return saving > 0 ? saving : 0
  }
  
  async getDescription(resourceData: ResourceData): Promise<string> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    const provider = await this.getCloudProvider(resourceData)
  
    if (!currentFamily) {
      return 'Switch this VM to Spot capacity to reduce compute cost.'
    }
  
    return `This ${provider} VM is a non-production workload that is currently in a RUNNING state, has an equivalent Spot option available for the same instance type and size so performance remains unchanged while pricing moves from on-demand to Spot, and based on its tags, runtime state, and pricing profile it is considered a strong candidate for Spot conversion to achieve ongoing compute cost savings.`
  }

  async getCurrentCost(orgId: number, resourceData: ResourceData): Promise<number> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (!currentFamily) return 0
  
    const monthly = currentFamily.hourlyCost * 24 * 30
    this.logger.debug(
      `[getCurrentCost][Spot] Using instance_type_mapping hourlyCost for ${resourceData.cloudId}: ${monthly}`,
    )
    return monthly
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (!currentFamily) return ''
  
    const spotFamily = await this.getSpotEligibleType(resourceData, currentFamily)
    if (!spotFamily) return ''
  
    const provider = await this.getCloudProvider(resourceData)
  
    const savingStr = potentialSaving.toFixed(2)
  
    if (provider === CloudProvider.AZURE) {
      return `Convert Azure VM ${resourceData.cloudId} from on-demand ${currentFamily.name} to Spot VM to save $${savingStr}/month`
    }
  
    if (provider === CloudProvider.AWS) {
      return `Convert AWS instance ${resourceData.cloudId} from on-demand ${currentFamily.name} to Spot to save $${savingStr}/month`
    }
  
    if (provider === CloudProvider.GCP) {
      return `Convert GCP VM ${resourceData.cloudId} from on-demand ${currentFamily.name} to Spot VM to save $${savingStr}/month`
    }
  
    return `Convert ${resourceData.cloudId} from on-demand ${currentFamily.name} to Spot VM to save $${savingStr}/month`
  }
  

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.SWITCH_TO_SPOT
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.SPOT
  }

  async validateBasedRule(resourceData: ResourceData): Promise<boolean> {
    this.logger.debug(`[validateBasedRule] Checking ${resourceData.cloudId}`)
  
    const cloudProvider = await this.getCloudProvider(resourceData)
    if (![CloudProvider.AWS, CloudProvider.GCP, CloudProvider.AZURE].includes(cloudProvider)) {
      this.logger.debug(
        `[validateBasedRule] Not a supported provider: ${cloudProvider}`,
      )
      return false
    }
  
    if (resourceData.resourceState !== 'RUNNING') {
      this.logger.debug(`[validateBasedRule] VM state is not RUNNING: ${resourceData.cloudId}`)
      return false;
    }

    const variant = resourceData.variant as any
    const tags = this.normalizeTags(cloudProvider, variant)
  
    if (Object.keys(tags).length === 0) {
      this.logger.debug(
        `[validateBasedRule] No tags found in variant for ${resourceData.cloudId}`,
      )
      return false
    }
  
    const environment = tags.Environment || tags.environment || ''
    const lifespan = tags.Lifespan || tags.lifespan || ''
  
    if (typeof environment === 'string') {
      const envLower = environment.toLowerCase()
      if (['prod', 'production', 'critical'].includes(envLower)) {
        this.logger.debug(
          `[validateBasedRule] Excluding prod env: ${environment} for ${resourceData.cloudId}`,
        )
        return false
      }
    }
  
    if (typeof lifespan === 'string' && lifespan.toLowerCase() === 'permanent') {
      this.logger.debug(
        `[validateBasedRule] Excluding permanent lifespan for ${resourceData.cloudId}`,
      )
      return false
    }
  
    const envLower =
      typeof environment === 'string' ? environment.toLowerCase() : ''
    const lifeLower =
      typeof lifespan === 'string' ? lifespan.toLowerCase() : ''
  
    if (
      ['dev', 'test', 'sandbox', 'development'].includes(envLower) ||
      ['temporary', 'ephemeral'].includes(lifeLower)
    ) {
      this.logger.debug(
        `[validateBasedRule] Eligible by tags for ${resourceData.cloudId}`,
      )
    } else {
      this.logger.debug(
        `[validateBasedRule] Not eligible by tags: ${JSON.stringify(
          tags,
        )} for ${resourceData.cloudId}`,
      )
      return false
    }
  
    const name = resourceData.cloudId.toLowerCase()
    if (name.includes('prod') || name.includes('production')) {
      this.logger.debug(
        `[validateBasedRule] cloudId indicates prod: ${resourceData.cloudId}`,
      )
      return false
    }
  
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (!currentFamily) {
      this.logger.debug(
        `[validateBasedRule] No current family: ${resourceData.cloudId}`,
      )
      return false
    }
  
    const spotFamily = await this.getSpotEligibleType(resourceData, currentFamily)
    if (!spotFamily) {
      this.logger.debug(
        `[validateBasedRule] No spot-eligible family found: ${resourceData.cloudId}`,
      )
      return false
    }
  
    this.logger.debug(
      `[validateBasedRule] Passed eligibility for ${resourceData.cloudId}`,
    )
    return true
  }  
}