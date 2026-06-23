import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable, Logger } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { InstanceTypeMappingType } from '@modules/system/instance-type/types/instance-type'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import _ from 'lodash'

const ENGINE_MAP = {
  aurora: 'Aurora',
  'aurora-mysql': 'Aurora MySQL',
  'aurora-postgresql': 'Aurora PostgreSQL',
  mariadb: 'MariaDB',
  'sqlserver-ex': 'SQL Server',
  'sqlserver-se': 'SQL Server',
  'sqlserver-web': 'SQL Server',
  'oracle-se1': 'Oracle',
  'oracle-se2': 'Oracle',
  'oracle-se2-cdb': 'Oracle',
  'oracle-ee-cdb': 'Oracle',
  postgres: 'PostgreSQL',
  mysql: 'MySQL',
}

const LICENSE_MAP = {
  'license-included': 'License included',
}

const DATABASE_EDITION_MAP = {
  'sqlserver-ex': 'Express',
  'sqlserver-se': 'Standard',
  'sqlserver-web': 'Web',
  'sqlserver-ee': 'Enterprise',
  'sqlserver-de': 'Developer',
  'oracle-se1': 'Standard',
  'oracle-se2': 'Standard Two',
  'oracle-ee': 'Enterprise',
}

@Injectable()
export class UnderutilizedRDSService extends GenerationBase {

  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_RDS,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      
      if (provider === CloudProvider.AZURE) {
        // For Azure SQL, use export_azure_sql_prices table for retail pricing
        return await this.getAzureSqlPotentialSavingFromExportTable(
          orgId,
          resourceData,
        )
      } else {
        // Use existing logic for AWS
        const currentFamily = await this.getCurrentFamilyType(resourceData)
        
        if (currentFamily) {
          const downStepFamily = await this.getDownsizingType(resourceData, currentFamily)
          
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
      }
      return 0
    } catch (error) {
      this.logger.error(
        `Error calculating potential saving for ${resourceData.cloudId}: ${error.message}`,
      )
      return 0
    }
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    currentFamily?: InstanceTypeMappingType,
  ): Promise<number> {
    try {
      const family =
        currentFamily || (await this.getCurrentFamilyType(resourceData))

      if (family) {
        return family.hourlyCost * 24 * 30
      }
      return 0
    } catch (error) {
      this.logger.error(
        `Error calculating current cost for ${resourceData.cloudId}: ${error.message}`,
      )
      return 0
    }
  }

  async getCurrentFamilyType(
    resourceData: ResourceData,
  ): Promise<InstanceTypeMappingType> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      
      if (provider === CloudProvider.AWS) {
        return this.getAwsCurrentFamilyType(resourceData)
      } else if (provider === CloudProvider.AZURE) {
        return this.getAzureCurrentFamilyType(resourceData)
      }
      
      return null
    } catch (error) {
      this.logger.error(`Error getting current family type for ${resourceData.cloudId}: ${error.message}`)
      return null
    }
  }

  private async getAwsCurrentFamilyType(resourceData: ResourceData): Promise<InstanceTypeMappingType> {
    try {
      const { variant, regionId }: { variant: any; regionId: string } = resourceData
      const region = regionId

      const instanceType = variant?.DBInstanceClass
      const databaseEngine = ENGINE_MAP[variant?.Engine]
      const licenseModel = LICENSE_MAP[variant?.LicenseModel]
      const deploymentOption = variant?.MultiAZ ? 'Multi-AZ' : 'Single-AZ'
      const databaseEdition = DATABASE_EDITION_MAP[variant?.Engine]

      // Get ALL potentially relevant pricing data for this instance type and region
      const allPricingData = await this.prisma.instanceTypeMapping.findMany({
        where: {
          provider: CloudProvider.AWS,
          name: instanceType,
          regionId: regionId,
          hourlyCost: { gt: 0 } // Ensure valid pricing
        },
        select: {
          id: true,
          name: true,
          hourlyCost: true,
          cpu: true,
          memory: true,
          variant: true,
          regionId: true,
          provider: true
        }
      })

      if (allPricingData.length === 0) {
        this.logger.warn(`No AWS pricing found for ${instanceType} in ${regionId}`)
        return null
      }

      // Score and rank ALL results for relevance
      const scoredPricing = allPricingData.map(pricing => {
        let score = 0
        const pricingVariant = pricing.variant as any || {}

        // Exact database engine match gets highest priority
        if (databaseEngine && pricingVariant.DatabaseEngine === databaseEngine) {
          score += 100
        } else if (databaseEngine) {
          // Partial engine family match (e.g., MySQL variants)
          if (pricingVariant.DatabaseEngine &&
            pricingVariant.DatabaseEngine.toLowerCase().includes(databaseEngine.toLowerCase().split(' ')[0])) {
            score += 50
          }
        }

        // Exact deployment option match
        if (deploymentOption && pricingVariant.DeploymentOption === deploymentOption) {
          score += 80
        } else if (deploymentOption === 'Single-AZ' && !pricingVariant.DeploymentOption) {
          // Default to Single-AZ if not specified
          score += 60
        }

        // License model match
        if (licenseModel && pricingVariant.LicenseModel === licenseModel) {
          score += 70
        } else if (!licenseModel && !pricingVariant.LicenseModel) {
          // Both undefined - likely no license required
          score += 40
        }

        // Database edition match
        if (databaseEdition && pricingVariant.DatabaseEdition === databaseEdition) {
          score += 60
        } else if (databaseEdition && pricingVariant.DatabaseEdition) {
          // Partial edition match (e.g., Standard variations)
          if (pricingVariant.DatabaseEdition.toLowerCase().includes(databaseEdition.toLowerCase()) ||
            databaseEdition.toLowerCase().includes(pricingVariant.DatabaseEdition.toLowerCase())) {
            score += 30
          }
        }

        // Prefer recent records (higher ID typically means more recent)
        score += Math.min(pricing.id / 1000, 10) // Cap at 10 points

        // Lower cost gets small bonus (but not primary factor)
        const costBonus = Math.max(0, 10 - (pricing.hourlyCost * 0.1))
        score += Math.min(costBonus, 5) // Cap at 5 points

        // Complete variant data bonus
        const variantFields = [
          pricingVariant.DatabaseEngine,
          pricingVariant.DeploymentOption,
          pricingVariant.LicenseModel,
          pricingVariant.DatabaseEdition
        ].filter(field => field !== undefined && field !== null)
        score += variantFields.length * 2 // 2 points per defined field

        return { ...pricing, relevanceScore: score }
      })

      // Sort by relevance score (highest first)
      scoredPricing.sort((a, b) => b.relevanceScore - a.relevanceScore)

      const mostRelevantPricing = scoredPricing[0]

      // If the top result has a very low score, it might not be a good match
      if (mostRelevantPricing.relevanceScore < 50) {
        this.logger.warn(`Best AWS pricing match has low relevance score (${mostRelevantPricing.relevanceScore}). Consider reviewing match criteria.`)
      }

      return {
        id: mostRelevantPricing.id,
        name: mostRelevantPricing.name,
        provider: mostRelevantPricing.provider,
        regionId: mostRelevantPricing.regionId,
        hourlyCost: mostRelevantPricing.hourlyCost,
        cpu: mostRelevantPricing.cpu,
        memory: mostRelevantPricing.memory,
        variant: mostRelevantPricing.variant
      }

    } catch (error) {
      this.logger.error(`Error getting AWS current family type: ${error.message}`)
      return null
    }
  }

  private async getAzureCurrentFamilyType(resourceData: ResourceData): Promise<InstanceTypeMappingType> {
    try {
      const variant = resourceData.variant as any
      const resourceType = variant?.type
      const sku = variant?.sku
      const regionId = resourceData.regionId

      if (resourceType === 'Microsoft.Sql/servers' || !resourceType || !sku || !regionId) {
        return null
      }

      const { databaseEngine, databaseEdition, vCoreCount } = this.extractAzureSqlInfo(resourceType, sku)
      if (!databaseEngine || !databaseEdition || !vCoreCount) {
        return null
      }

      // Get ALL potentially relevant pricing data using raw SQL
      const allPricingData = await this.prisma.$queryRaw<any[]>`
      SELECT 
        id,
        hourly_cost as "hourlyCost",
        monthly_cost as "monthlyCost", 
        v_core_count as "vCoreCount",
        database_engine as "databaseEngine",
        database_edition as "databaseEdition",
        "pricingType",
        created_date_time as "createdDateTime"
        FROM cloud_provider_driver.export_azure_sql_prices
        WHERE region_id = ${regionId}
        AND database_engine = ${databaseEngine}
        AND "pricingType" IN ('Consumption', 'PayAsYouGo')
        AND hourly_cost > 0
    `
      if (allPricingData.length === 0) {
        this.logger.warn(`No Azure pricing found for ${databaseEngine} in ${regionId}`)
        return null
      }

      const scoredPricing = allPricingData.map(pricing => {
        let score = 0

        if (pricing.databaseEdition === databaseEdition) score += 100
        else if (['Standard', 'GeneralPurpose'].includes(pricing.databaseEdition)) score += 50

        if (pricing.vCoreCount === vCoreCount) score += 80
        else {
          const vCoreDiff = Math.abs(pricing.vCoreCount - vCoreCount)
          score += Math.max(0, 60 - (vCoreDiff * 10))
        }

        if (pricing.pricingType === 'Consumption') score += 30
        else if (pricing.pricingType === 'PayAsYouGo') score += 20

        const daysDiff = pricing.createdDateTime ?
          Math.floor((Date.now() - new Date(pricing.createdDateTime).getTime()) / (1000 * 60 * 60 * 24)) : 365
        score += Math.max(0, 20 - daysDiff)

        score += Math.max(0, 10 - (pricing.hourlyCost * 0.1))

        return { ...pricing, relevanceScore: score }
      })

      scoredPricing.sort((a, b) => b.relevanceScore - a.relevanceScore)
      const mostRelevantPricing = scoredPricing[0]

      return this.mapAzurePricingToInstanceTypeMapping(mostRelevantPricing, resourceData)

    } catch (error) {
      this.logger.error(`Error getting Azure current family type: ${error.message}`)
      return null
    }
  }

  async getDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      if (provider === CloudProvider.AWS) {
        return this.getAwsDownsizingType(resourceData, currentFamily)
      } else if (provider === CloudProvider.AZURE) {
        return this.getAzureDownsizingType(resourceData, currentFamily)
      }
      return null
    } catch (error) {
      this.logger.error(`Error getting downsizing type for ${resourceData.cloudId}: ${error.message}`)
      return null
    }
  }

  private async getAwsDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType> {
    const parts = currentFamily.name.split('.')
    const prefixType = parts.slice(0, -1).join('.') + '.'
    const suffixType = parts[parts.length - 1]
    const deploymentOption = currentFamily?.variant?.DeploymentOption
    const databaseEngine = currentFamily?.variant?.DatabaseEngine
    const licenseModel = currentFamily?.variant?.LicenseModel
    const databaseEdition = currentFamily?.variant?.DatabaseEdition
    const downStepQuery = `
      select * from cloud_provider_driver.instance_type_mapping itm
      where itm."provider" = '${CloudProvider.AWS}'
      and itm."regionId" = '${currentFamily.regionId}'
      ${databaseEngine ? `and itm."variant"->>'DatabaseEngine' = '${databaseEngine}'` : ''}
      ${deploymentOption ? `and itm."variant"->>'DeploymentOption' = '${deploymentOption}'` : ''}
      ${licenseModel ? `and itm."variant"->>'LicenseModel' = '${licenseModel}'` : ''}
      ${databaseEdition ? `and itm."variant"->>'DatabaseEdition' = '${databaseEdition}'` : ''}
      and
      (
        itm."cpu" < ${currentFamily.cpu}
        or
        itm."memory" < ${currentFamily.memory}
      )
      and itm."hourlyCost" < ${currentFamily.hourlyCost}
      order by itm."hourlyCost" desc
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

  private async getAzureDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType> {
    try {
      const variant = resourceData.variant as any
      const resourceType = variant?.type
      const sku = variant?.sku
      const regionId = resourceData.regionId

      if (!resourceType || !sku || !regionId) {
        return null
      }

      const { databaseEngine, databaseEdition, vCoreCount } = this.extractAzureSqlInfo(resourceType, sku)
      if (!databaseEngine || !databaseEdition || !vCoreCount) {
        return null
      }

      // Strategy 1: Try to find a smaller vCore configuration
      const smallerPricingData = await this.prisma.exportAzureSqlPrices.findMany({
        where: {
          regionId: regionId,
          databaseEngine: databaseEngine,
          databaseEdition: databaseEdition,
          pricingType: 'Consumption',
          vCoreCount: { lt: vCoreCount },
          hourlyCost: { gt: 0 }
        },
        select: {
          hourlyCost: true,
          monthlyCost: true,
          vCoreCount: true,
          databaseEngine: true,
          databaseEdition: true
        },
        orderBy: { vCoreCount: 'desc' }
      })

      if (smallerPricingData.length > 0) {
        const downsizingPricing = smallerPricingData[0]
        return this.mapAzurePricingToInstanceTypeMapping(downsizingPricing, resourceData)
      }

      // Strategy 2: If no smaller configuration, try a different edition with lower cost
      const alternativeEditions = this.getAlternativeEditions(databaseEdition)
      for (const alternativeEdition of alternativeEditions) {
        const alternativePricingData = await this.prisma.exportAzureSqlPrices.findMany({
          where: {
            regionId: regionId,
            databaseEngine: databaseEngine,
            databaseEdition: alternativeEdition,
            pricingType: 'Consumption',
            vCoreCount: { lte: vCoreCount },
            hourlyCost: { gt: 0 }
          },
          select: {
            hourlyCost: true,
            monthlyCost: true,
            vCoreCount: true,
            databaseEngine: true,
            databaseEdition: true
          },
          orderBy: { vCoreCount: 'desc' }
        })

        if (alternativePricingData.length > 0) {
          const alternativePricing = alternativePricingData[0]
          return this.mapAzurePricingToInstanceTypeMapping(alternativePricing, resourceData)
        }
      }

      return null
    } catch (error) {
      this.logger.error(`Error getting Azure downsizing type: ${error.message}`)
      return null
    }
  }

  private extractAzureSqlInfo(resourceType: string, sku: any): { databaseEngine: string; databaseEdition: string; vCoreCount: number } {
    let databaseEngine = 'SQL Server'
    let databaseEdition = 'GeneralPurpose'
    let vCoreCount = 1

    if (resourceType.includes('Microsoft.Sql/servers/databases')) {
      databaseEngine = 'SQL Server'
      const originalEdition = sku?.tier || 'Standard'

      // Map Azure SQL editions to our pricing table editions
      databaseEdition = originalEdition
      if (originalEdition === 'DataWarehouse' || originalEdition === 'System') {
        // Skip DataWarehouse and System databases as they don't have standard pricing
        return { databaseEngine: null, databaseEdition: null, vCoreCount: null }
      } else if (originalEdition === 'Hyperscale') {
        databaseEdition = 'Premium' // Map Hyperscale to Premium pricing
      } else if (originalEdition === 'Basic') {
        databaseEdition = 'Standard' // Map Basic to Standard pricing
      }

      // Extract vCore count from different SKU patterns
      const skuName = sku?.name || ''

      // Pattern 1: GP_S_Gen5_X (General Purpose)
      let vCoreMatch = skuName.match(/GP_S_Gen5_(\d+)/)
      if (vCoreMatch) {
        vCoreCount = parseInt(vCoreMatch[1])
      } else {
        // Pattern 2: Basic, Standard, Premium with capacity
        if (sku?.capacity) {
          vCoreCount = sku.capacity
        } else {
          // Pattern 3: Try to extract from SKU name
          vCoreMatch = skuName.match(/(\d+)/)
          if (vCoreMatch) {
            vCoreCount = parseInt(vCoreMatch[1])
          }
        }
      }
    } else if (resourceType.includes('Microsoft.DBforPostgreSQL')) {
      databaseEngine = 'PostgreSQL'
      databaseEdition = sku?.tier || 'GeneralPurpose'
      // Extract vCore count from SKU name (e.g., "Standard_D2ds_v5" -> 2 vCores)
      const vCoreMatch = sku?.name?.match(/D(\d+)ds_v\d+/)
      vCoreCount = vCoreMatch ? parseInt(vCoreMatch[1]) : 1
    } else {
      return { databaseEngine: null, databaseEdition: null, vCoreCount: null }
    }

    return { databaseEngine, databaseEdition, vCoreCount }
  }

  private mapAzurePricingToInstanceTypeMapping(
    pricingData: any,
    resourceData: ResourceData,
  ): InstanceTypeMappingType {
    return {
      id: 0, // Not used for pricing calculations
      name: `${pricingData.databaseEngine}-${pricingData.databaseEdition}-${pricingData.vCoreCount}`,
      provider: CloudProvider.AZURE,
      regionId: resourceData.regionId,
      hourlyCost: pricingData.hourlyCost,
      cpu: pricingData.vCoreCount,
      memory: pricingData.vCoreCount * 2, // Estimate memory based on vCores
      variant: {
        DatabaseEngine: pricingData.databaseEngine,
        DatabaseEdition: pricingData.databaseEdition,
        VCoreCount: pricingData.vCoreCount,
      },
    }
  }

  private getAlternativeEditions(currentEdition: string): string[] {
    // Define alternative editions with lower cost
    const alternatives: { [key: string]: string[] } = {
      'Premium': ['GeneralPurpose', 'Standard', 'Basic'],
      'BusinessCritical': ['GeneralPurpose', 'Standard', 'Basic'],
      'GeneralPurpose': ['Standard', 'Basic'],
      'Standard': ['Basic'],
      'Hyperscale': ['Premium', 'GeneralPurpose', 'Standard'],
      'Basic': [] // No cheaper alternatives
    }
    return alternatives[currentEdition] || []
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      const currentFamily = await this.getCurrentFamilyType(resourceData)
      const downsizingFamily = await this.getDownsizingType(resourceData, currentFamily)

      if (provider === CloudProvider.AZURE) {
        const currentConfig = currentFamily ?
          `${currentFamily.variant?.DatabaseEngine} ${currentFamily.variant?.DatabaseEdition} ${currentFamily.variant?.VCoreCount}vCore` :
          'current configuration'

        const recommendedConfig = downsizingFamily ?
          `${downsizingFamily.variant?.DatabaseEngine} ${downsizingFamily.variant?.DatabaseEdition} ${downsizingFamily.variant?.VCoreCount}vCore` :
          'smaller configuration'

        return `Save $${Math.round(potentialSaving)}/month by downsizing Azure SQL Database '${resourceData.cloudId}' from ${currentConfig} to ${recommendedConfig}`
      } else {
        // AWS
        const currentInstance = currentFamily?.name || 'current instance'
        const recommendedInstance = downsizingFamily?.name || 'smaller instance'

        return `Save $${Math.round(potentialSaving)}/month by downsizing RDS '${resourceData.cloudId}' from ${currentInstance} to ${recommendedInstance}`
      }
    } catch (error) {
      this.logger.error(`Error generating title for ${resourceData.cloudId}: ${error.message}`)
      return `Downsize underutilized SQL database '${resourceData.cloudId}' to save costs`
    }
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      const currentFamily = await this.getCurrentFamilyType(resourceData)
      const downsizingFamily = await this.getDownsizingType(resourceData, currentFamily)

      if (provider === CloudProvider.AZURE) {
        const currentConfig = currentFamily ?
          `${currentFamily.variant?.VCoreCount} vCore` :
          'current'

        const recommendedConfig = downsizingFamily ?
          `${downsizingFamily.variant?.VCoreCount} vCore` :
          'smaller'

        this.logger.debug(`Downsize from ${currentConfig} to ${recommendedConfig} configuration to optimize costs for this underutilized Azure SQL Database`)

        return `Downsize from ${currentConfig} to ${recommendedConfig} configuration to optimize costs for this underutilized Azure SQL Database`
      } else {
        // AWS
        const currentInstance = currentFamily?.name || 'current instance'
        const recommendedInstance = downsizingFamily?.name || 'smaller instance'

        return `Downsize from ${currentInstance} to ${recommendedInstance} to optimize costs for this underutilized RDS instance`
      }
    } catch (error) {
      this.logger.error(`Error getting action for ${resourceData.cloudId}: ${error.message}`)
      return 'Downsize the underutilized database to optimize costs'
    }
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<any[]> {
    try {
      // Filter out disabled rules
      const rules = setting.filter((item) => item.status === true)
      return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
    } catch (error) {
      this.logger.error(`Error getting rules: ${error.message}`)
      return []
    }
  }

  async getAzureSqlPotentialSavingFromExportTable(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    try {
      const currentFamily = await this.getAzureCurrentFamilyType(resourceData)
      if (!currentFamily) {
        return 0
      }

      const downStepFamily = await this.getAzureDownsizingType(
        resourceData,
        currentFamily,
      )
      if (!downStepFamily) {
        return 0
      }

      const currentPricing = await this.getCurrentCost(
        orgId,
        resourceData,
        currentFamily,
      )
      const downStepPricing = downStepFamily.hourlyCost * 24 * 30
      const saving = currentPricing - downStepPricing

      return saving > 0 ? saving : 0
    } catch (error) {
      this.logger.error(
        `Error calculating Azure SQL potential saving for ${resourceData.cloudId}: ${error.message}`,
      )
      return 0
    }
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_RDS
  }
}
