import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '../../../prisma/prisma.service'
import { ResourceData } from '@prisma/client'
import { Integration } from '@prisma/client'
import { CloudRecommendationState } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationPriority } from '../../../../@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationCategoryEnum, CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import moment from 'moment';

/**
 * Azure-specific implementation of the Hybrid Benefit (AHB) recommendation.
 *
 * BUSINESS LOGIC:
 * - Scans Azure VMs and SQL resources for AHB eligibility
 * - Calculates monthly savings: Windows VM = (windowsPrice - linuxPrice) * 730
 * - Calculates monthly savings: SQL Server = cores * sqlCoreCost * editionMultiplier * ahbDiscount
 * - Assigns priority based on savings thresholds (High ≥ $1000, Medium ≥ $500, Low < $500)
 *
 * ARCHITECTURE:
 * - This service is called by AhbService (parent) which handles provider routing
 * - Uses Prisma to query resource_data, instance_type_mapping, and sql_license_mapping
 * - Returns RecommendationCreateInterface[] for bulk insertion
 */
@Injectable()
export class AhbAzureService {
  private readonly logger = new Logger(AhbAzureService.name)

  private static readonly HOURS_PER_MONTH = 730
  private static readonly EDITION_MULTIPLIER = {
    ENTERPRISE: 1.0,
    STANDARD: 0.5,
    WEB: 0.1,
  }

  private static readonly SQL_LICENSE_COST_BY_EDITION: Record<string, number> = {
    ENTERPRISE: 273.75, // Based on F16s 
    STANDARD: 136.88,   // Approximately half of Enterprise
    WEB: 27.38,         // Approximately 10% of Enterprise
  }

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Main entry point called by AhbService.
   * Fetches eligible resources and calculates AHB recommendations.
   */
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    this.logger.log(`Starting AHB analysis for integration ${integration.id}`)

    try {
      const resources = await this.getEligibleResources(integration.id)
      this.logger.log(`Found ${resources.length} potential AHB-eligible resources`)

      const recommendations: RecommendationCreateInterface[] = []

      for (const resource of resources) {
        try {
          const resourceRecommendations: RecommendationCreateInterface[] = []
          
          // Check for Windows VM AHB opportunity
          if (this.isWindowsVm(resource.variant as any) && !(await this.isAhbEnabled(resource, integration.id))) {
            const windowsSavings = await this.calculateWindowsVmSavings(resource)
            if (windowsSavings > 0) {
              resourceRecommendations.push(await this.createRecommendation(jobInfoId, resource, windowsSavings, 'WindowsVM', integration.id))
            }
          }
          
          // Check for SQL Server AHB opportunity (can be in addition to Windows AHB)
          if (this.isSqlServer(resource.variant as any) && !(await this.isAhbEnabled(resource, integration.id))) {
            const sqlSavings = await this.calculateSqlServerSavings(resource, integration.id)
            if (sqlSavings > 0) {
              resourceRecommendations.push(await this.createRecommendation(jobInfoId, resource, sqlSavings, 'SQLServer', integration.id))
            }
          }
          
          // Add all recommendations for this resource
          resourceRecommendations.forEach(rec => {
            recommendations.push(rec)
          })
        } catch (error) {
          this.logger.warn(
            `Failed to process resource ${resource.cloudId}: ${error.message}`,
          )
        }
      }

      this.logger.log(`Generated ${recommendations.length} AHB recommendations`)
      return recommendations
    } catch (error) {
      this.logger.error(`Failed to fetch AHB recommendations for integration ${integration.id}: ${error.message}`)
      // Return empty array instead of throwing error to prevent 500 status
      return []
    }
  }

  /**
   * Fetch Azure resources that could potentially benefit from AHB.
   * Includes Windows VMs and SQL Server resources from ALL job_info entries for the integration.
   */
  private async getEligibleResources(integrationId: number): Promise<ResourceData[]> {
    // Get ALL resource data for this integration that could be VMs or SQL Server
    return this.prisma.resourceData.findMany({
      where: {
        jobInfo: { integrationId },
        isDeleted: false,
        OR: [
          // Look for actual VMs across all resource types
          {
            variant: {
              path: ['type'],
              equals: 'Microsoft.Compute/virtualMachines'
            }
          },
          // Look for SQL Server resources across all resource types
          {
            variant: {
              path: ['type'],
              string_starts_with: 'Microsoft.Sql/'
            }
          },
          // Look for SQL Virtual Machines (SQL Server on Azure VMs)
          {
            variant: {
              path: ['type'],
              equals: 'Microsoft.SqlVirtualMachine/SqlVirtualMachines'
            }
          }
        ]
      },
      include: {
        jobInfo: {
          include: {
            integration: true,
          },
        },
      },
    })
  }

  /**
   * Calculate Windows VM AHB savings using ONLY real pricing data
   * 
   * WINDOWS AHB SAVINGS CALCULATION:
   * According to Azure pricing, Windows AHB saves the Windows Server license portion.
   * From Azure calculator: Windows license cost = (windowsPrice - linuxPrice) 
   */
  private async calculateWindowsVmSavings(resource: ResourceData): Promise<number> {
    try {
      const variant = resource.variant as any
      const vmName = variant?.vmHardwareInfo?.name || variant?.hardwareProfile?.vmSize
      const regionId = resource.regionId

      if (!vmName || !regionId) {
        this.logger.warn(
          `Missing VM details for resource ${resource.cloudId}: vmName=${vmName}, regionId=${regionId}`,
        )
        return 0
      }

      // Get ONLY real pricing from ExportAzureVmPrices table
      const vmPricing = await this.prisma.exportAzureVmPrices.findFirst({
        where: {
          vmName: vmName,
          regionId: regionId,
          paymentType: 'pay-as-you-go',
          tier: 'Standard',
          linuxPrice: { gt: 0 },
          windowsPrice: { gt: 0 },
        },
        select: {
          linuxPrice: true,
          windowsPrice: true,
        },
      })

      if (!vmPricing?.linuxPrice || !vmPricing?.windowsPrice) {
        return 0  // Return 0 instead of using fallback estimation
      }

      // Use ONLY accurate pricing from export table
      const linuxPrice = vmPricing.linuxPrice
      const windowsPrice = vmPricing.windowsPrice
      // Calculate Windows license cost (difference between Windows and Linux pricing)
      const windowsLicenseCostPerHour = windowsPrice - linuxPrice
      
      const ahbSavingsPerHour = windowsLicenseCostPerHour
      const hoursPerMonth = 730 // Average hours per month
      const monthlySavings = ahbSavingsPerHour * hoursPerMonth

      // Only return savings if they are meaningful (at least $10/month)
      return monthlySavings > 10 ? monthlySavings : 0
    } catch (error) {
      this.logger.error(`Error calculating Windows VM savings for ${resource.cloudId}:`, error)
      return 0
    }
  }

  /**
   * Calculate SQL Server AHB savings using REAL data from AzureCostAndUsage
   * 
   * SQL SERVER AHB SAVINGS CALCULATION:
   * - Get actual SQL Server vCore pricing from AzureCostAndUsage table
   * - Calculate total license cost based on VM cores
   */
  private async calculateSqlServerSavings(resource: ResourceData, integrationId: number): Promise<number> {
    try {
    const variant = resource.variant as any
    let vmSize: string | undefined
      let coreCount = 0
    
    // For SQL Virtual Machines, we need to get VM size from the corresponding VM resource
    if (variant?.type === 'Microsoft.SqlVirtualMachine/SqlVirtualMachines') {
      // Look for corresponding VM resource with same name
      const correspondingVm = await this.prisma.resourceData.findFirst({
        where: {
          jobInfo: { integrationId: integrationId },
          name: resource.name,
          variant: {
            path: ['type'],
            equals: 'Microsoft.Compute/virtualMachines'
          }
        },
        select: {
          variant: true
        }
      })
      
      if (correspondingVm) {
        const vmVariant = correspondingVm.variant as any
        vmSize = vmVariant?.vmHardwareInfo?.name || vmVariant?.hardwareProfile?.vmSize
      } else {
        return 0
      }
    } else {
      // For direct SQL resources, try to get VM size from different property paths
      vmSize = variant?.hardwareProfile?.vmSize || 
               variant?.vmSize || 
                 variant?.properties?.hardwareProfile?.vmSize ||
                 variant?.vmHardwareInfo?.name
    }
    
    const regionId = resource.regionId

    if (!vmSize || !regionId) {
      return 0
    }

      // Extract core count from VM size using comprehensive patterns
      const corePatterns = [
        /[Dd](\d+)/, // D4, D16, etc.
        /[Ff](\d+)/, // F16, F8, etc.  
        /[Ee](\d+)/, // E8, E16, etc.
        /[Bb](\d+)/, // B2, B4, etc.
        /[Mm](\d+)/, // M64, M128, etc.
        /[Ll](\d+)/, // L8, L16, etc.
        /[Nn](\d+)/, // N4, N8, etc.
        /(\d+)/ // Fallback to any number
      ]

      for (const pattern of corePatterns) {
        const match = vmSize.match(pattern)
        if (match) {
          const potentialCores = parseInt(match[1])
          // Validate core count is reasonable (1-128 cores for Azure VMs)
          if (potentialCores >= 1 && potentialCores <= 128) {
            coreCount = potentialCores
            break
          }
        }
      }

      if (coreCount === 0) {
        return 0
      }

      // Get REAL SQL Server vCore pricing from AzureCostAndUsage table
      const sqlVCorePricing = await this.prisma.azureCostAndUsage.findFirst({
        where: {
          AND: [
            { meterName: { contains: 'vCore', mode: 'insensitive' } },
            { 
              OR: [
                { productName: { contains: 'SQL Database', mode: 'insensitive' } },
                { productName: { contains: 'SQL Managed Instance', mode: 'insensitive' } },
                { productName: { contains: 'SQL Server', mode: 'insensitive' } }
              ]
            },
            { effectivePrice: { gt: 0 } },
            { resourceLocation: { equals: regionId, mode: 'insensitive' } },
            { pricingModel: 'OnDemand'}
          ]
        },
        select: {
          productName: true,
          meterName: true,
          effectivePrice: true,
          unitOfMeasure: true,
          resourceLocation: true,
          billingCurrencyCode: true
        },
        orderBy: { effectivePrice: 'desc' }  // Get the higher-priced SQL licensing
      })

      if (!sqlVCorePricing?.effectivePrice) {
        
        // Fallback to calculated pricing based on Azure calculator data
        const sqlEdition = this.detectSqlEdition(variant)
        const sqlLicenseCostPerCorePerHour = (AhbAzureService.SQL_LICENSE_COST_BY_EDITION[sqlEdition] || 
                                             AhbAzureService.SQL_LICENSE_COST_BY_EDITION.ENTERPRISE) / 730 // Convert monthly to hourly
        
        const hoursPerMonth = 730
        const totalMonthlySqlLicenseCost = coreCount * sqlLicenseCostPerCorePerHour * hoursPerMonth
        const monthlySavings = totalMonthlySqlLicenseCost
        
        return monthlySavings > 50 ? monthlySavings : 0
      }

      // Currency conversion using bill_ops.exchange_rate table
      let priceInUSD = sqlVCorePricing.effectivePrice
      if (sqlVCorePricing.billingCurrencyCode !== 'USD') {
        try {
          // Get the latest exchange rate from bill_ops.exchange_rate table
          const exchangeRateData = await this.prisma.$queryRaw<{exchange_rate: number}[]>`
            SELECT exchange_rate 
            FROM bill_ops.exchange_rate 
            WHERE currency_code = ${sqlVCorePricing.billingCurrencyCode}
            ORDER BY date DESC 
            LIMIT 1
          `
          
          if (exchangeRateData && exchangeRateData.length > 0) {
            const exchangeRate = exchangeRateData[0].exchange_rate
            // Convert foreign currency to USD (divide by exchange rate since rate is foreign currency per USD)
            priceInUSD = sqlVCorePricing.effectivePrice / exchangeRate
            this.logger.debug(`Converted ${sqlVCorePricing.effectivePrice} ${sqlVCorePricing.billingCurrencyCode} to ${priceInUSD} USD using exchange rate ${exchangeRate} for resource ${resource.cloudId}`)
          } else {
            this.logger.warn(`No exchange rate found for ${sqlVCorePricing.billingCurrencyCode} for resource ${resource.cloudId}, using original price`)
          }
        } catch (error) {
          this.logger.error(`Error getting exchange rate for ${sqlVCorePricing.billingCurrencyCode}: ${error.message}`)
        }
      }

      // Calculate monthly SQL license cost using REAL Azure pricing data
      const sqlLicenseCostPerCorePerHour = priceInUSD
      const hoursPerMonth = 730
      const totalMonthlySqlLicenseCost = coreCount * sqlLicenseCostPerCorePerHour * hoursPerMonth
      const monthlySavings = totalMonthlySqlLicenseCost

      // Only return savings if they are meaningful (at least $50/month for SQL)
      return monthlySavings > 50 ? monthlySavings : 0

    } catch (error) {
      this.logger.error(`Error calculating SQL Server savings for ${resource.cloudId}:`, error)
      return 0
    }
  }

  /**
   * Detect SQL Server edition from resource variant
   */
  private detectSqlEdition(variant: any): string {
    const productName = variant?.productName?.toLowerCase() || ''
    const meterName = variant?.meterName?.toLowerCase() || ''
    const resourceName = variant?.name?.toLowerCase() || ''
    
    if (productName.includes('enterprise') || meterName.includes('enterprise') || resourceName.includes('enterprise')) {
      return 'ENTERPRISE'
    }
    if (productName.includes('standard') || meterName.includes('standard') || resourceName.includes('standard')) {
      return 'STANDARD'
    }
    if (productName.includes('web') || meterName.includes('web') || resourceName.includes('web')) {
      return 'WEB'
    }
    
    // Default to Enterprise for maximum savings calculation
    return 'ENTERPRISE'
  }

  // ====================== PRIORITY & DESCRIPTION ======================

  /**
   * Assign recommendation priority based on monthly savings amount.
   */
  private getPriority(savings: number): RecommendationPriority {
    if (savings >= 1000) return RecommendationPriority.HIGH
    if (savings >= 500) return RecommendationPriority.MEDIUM
    return RecommendationPriority.LOW
  }

  /**
   * Build human-readable description for the recommendation.
   */
  private buildDescription(resource: ResourceData, savings: number, resourceType: string): string {
    const resourceName = resource.name || resource.cloudId

    if (resourceType === 'WindowsVM') {
      return `Enable Azure Hybrid Benefit for Windows VM "${resourceName}" to save approximately $${savings.toFixed(
        2,
      )} per month on licensing costs.`
    }

    if (resourceType === 'SQLServer') {
      return `Enable Azure Hybrid Benefit for SQL Server resource "${resourceName}" to save approximately $${savings.toFixed(
        2,
      )} per month on licensing costs.`
    }

    return `Enable Azure Hybrid Benefit for "${resourceName}" to reduce licensing costs by approximately $${savings.toFixed(
      2,
    )} per month.`
  }

  private getCurrentLicenseType(resource: ResourceData, resourceType: string): string {
    const variant = resource.variant as any
    
    // For Windows VMs
    if (resourceType === 'WindowsVM') {
      return variant?.licenseType || 'Windows_Client'
    }
    
    // For SQL Server
    if (resourceType === 'SQLServer') {
      return variant?.licenseType || variant?.sqlServerLicenseType || 'LicenseIncluded'
    }
    
    return 'Unknown'
  }

  private getRecommendedLicenseType(resource: ResourceData, resourceType: string): string {
    // For Windows VMs, recommend Windows_Server AHB
    if (resourceType === 'WindowsVM') {
      return 'Windows_Server'
    }
    
    // For SQL Server, recommend BasePrice (BYOL) AHB
    if (resourceType === 'SQLServer') {
      return 'BasePrice'
    }
    
    return 'Unknown'
  }

  private async checkEligibility(resource: ResourceData, integrationId: number): Promise<boolean> {
    const variant = resource.variant as any
    
    // Check if resource is eligible for AHB
    const isEligibleType = this.isWindowsVm(variant) || this.isSqlServer(variant)
    const isAhbAlreadyEnabled = await this.isAhbEnabled(resource, integrationId)
    
    return isEligibleType && !isAhbAlreadyEnabled
  }

  private buildTitle(resource: ResourceData, savings: number, resourceType: string): string {
    const resourceName = resource.name || resource.cloudId

    if (resourceType === 'WindowsVM') {
      return `Enable Azure Hybrid Benefit for Windows VM "${resourceName}"`
    }

    if (resourceType === 'SQLServer') {
      return `Enable Azure Hybrid Benefit for SQL Server resource "${resourceName}"`
    }

    return `Enable Azure Hybrid Benefit for "${resourceName}"`
  }

  // ====================== ELIGIBILITY CHECKS ======================

  /**
   * Determine if a resource is a Windows Server VM eligible for AHB.
   * Checks Azure resource type, OS information, and license type.
   * Only Windows Server VMs are eligible for AHB, not Windows Client VMs.
   */
  private isWindowsVm(variant: any): boolean {
    const isVm = variant?.type === 'Microsoft.Compute/virtualMachines'
    
    if (!isVm) return false
    
    // Check license type first - this is the most reliable indicator
    const licenseType = variant?.licenseType
    
    // If licenseType is Windows_Client, this is NOT eligible for AHB
    if (licenseType === 'Windows_Client') {
      return false
    }
    
    // If licenseType is Windows_Server, this is already using AHB
    if (licenseType === 'Windows_Server') {
      return false // Already using AHB, no recommendation needed
    }
    
    // For empty/null licenseType, check if it's actually a Windows Server VM
    // Check multiple possible locations for OS information
    const osType = variant?.storageProfile?.osDisk?.osType?.toLowerCase() ||
                   variant?.properties?.storageProfile?.osDisk?.osType?.toLowerCase()
    
    const hasWindowsConfig = variant?.osProfile?.windowsConfiguration || 
                            variant?.properties?.osProfile?.windowsConfiguration
    
    // Check for Windows Server-specific VM image references
    const imageReference = variant?.storageProfile?.imageReference || variant?.properties?.storageProfile?.imageReference
    const isWindowsServerImage = imageReference?.publisher?.toLowerCase()?.includes('microsoft') && 
                                (imageReference?.offer?.toLowerCase()?.includes('windows-server') || 
                                 imageReference?.offer?.toLowerCase()?.includes('windowsserver') ||
                                 imageReference?.sku?.toLowerCase()?.includes('server'))
    
    // Only return true if it's a Windows OS AND appears to be Windows Server (not Client)
    const isWindows = osType === 'windows' || hasWindowsConfig
    const isWindowsServer = isWindowsServerImage || (isWindows && !this.isWindowsClientImage(variant))
      
    return isWindowsServer
  }

  /**
   * Helper function to detect Windows Client images
   */
  private isWindowsClientImage(variant: any): boolean {
    const imageReference = variant?.storageProfile?.imageReference || variant?.properties?.storageProfile?.imageReference
    
    if (!imageReference) return false
    
    const offer = imageReference?.offer?.toLowerCase() || ''
    const sku = imageReference?.sku?.toLowerCase() || ''
    
    // Check for Windows Client-specific indicators
    return offer.includes('windows-10') || 
           offer.includes('windows-11') || 
           offer.includes('windows10') || 
           offer.includes('windows11') ||
           sku.includes('win10') || 
           sku.includes('win11') ||
           sku.includes('windows-10') || 
           sku.includes('windows-11')
  }

  /**
   * Determine if a resource is a SQL Server.
   * Checks for Azure SQL services, SQL Virtual Machines, or VMs with SQL Server licenses.
   */
  private isSqlServer(variant: any): boolean {
    // Check for Azure SQL services
    const isAzureSql = variant?.type?.startsWith('Microsoft.Sql/')
    
    // Check for SQL Virtual Machines
    const isSqlVm = variant?.type === 'Microsoft.SqlVirtualMachine/SqlVirtualMachines'
    
    // Check for VMs with SQL Server licensing
    const hasComputeVmWithSql = variant?.type === 'Microsoft.Compute/virtualMachines' &&
      (variant?.sqlServerLicenseType || 
       variant?.licenseType?.includes('SQL') ||
       variant?.properties?.sqlServerLicenseType ||
       variant?.properties?.licenseType?.includes('SQL'))
    
    // Check for SQL in resource naming or tagging
    const resourceName = (variant?.name || '').toLowerCase()
    const hasSqlInName = resourceName.includes('sql') && !resourceName.includes('mysql') && !resourceName.includes('postgresql')
    
    const isSql = isAzureSql || isSqlVm || hasComputeVmWithSql || hasSqlInName
        
    return isSql
  }

  /**
   * Check if AHB is already enabled on the resource.
   * Looks for common AHB flags in the variant JSON.
   * For SQL Virtual Machines, also checks the corresponding VM resource.
   */
  private async isAhbEnabled(resource: ResourceData, integrationId: number): Promise<boolean> {
    const variant = resource.variant as any
    
    // Check current resource variant
    if (variant?.licenseType === 'Windows_Server' ||
        variant?.licenseType === 'RHEL_BYOS' ||
        variant?.hybridBenefit === true ||
        variant?.ahbEnabled === true) {
      return true
    }
    
    // For SQL Virtual Machines, also check the corresponding VM resource
    if (variant?.type === 'Microsoft.SqlVirtualMachine/SqlVirtualMachines') {
      try {
        const correspondingVm = await this.prisma.resourceData.findFirst({
          where: {
            jobInfo: { integrationId: integrationId },
            name: resource.name,
            variant: {
              path: ['type'],
              equals: 'Microsoft.Compute/virtualMachines'
            }
          },
          select: { variant: true }
        })
        
        if (correspondingVm) {
          const vmVariant = correspondingVm.variant as any
          return vmVariant?.licenseType === 'Windows_Server' ||
                 vmVariant?.licenseType === 'RHEL_BYOS' ||
                 vmVariant?.hybridBenefit === true ||
                 vmVariant?.ahbEnabled === true
        }
      } catch (error) {
        this.logger.warn(`Failed to check corresponding VM for SQL resource ${resource.cloudId}: ${error.message}`)
      }
    }
    
    return false
  }

  private async createRecommendation(jobInfoId: number, resource: ResourceData, savings: number, resourceType: string, integrationId: number): Promise<RecommendationCreateInterface> {
    const priority = this.getPriority(savings)
    const currentCost = await this.getCurrentCost(integrationId, resource);
    
    const rawSavings = savings;
    const MAX_AHB_RATIO = 0.6;
    const maxAllowedSavings = currentCost * MAX_AHB_RATIO;
    const finalSavings = Math.min(rawSavings, maxAllowedSavings);
    
    // Generate unique recommendation cloud ID for each recommendation type
    const recommendationCloudId = `${resource.cloudId}-AHB-${resourceType}`
    
    const recommendation: RecommendationCreateInterface = {
      jobInfoId,
      resourceDataId: resource.id,
      regionId: resource.regionId,
      currentCost,
      potentialSaving: Math.round(finalSavings * 100) / 100, // Round to 2 decimals
      currencyUnit: 'USD',
      provider: CloudProvider.AZURE,
      priority,
      category: 'COST',
      state: RecommendationState.ACTIVE,
      cloudState: CloudRecommendationState.ACTIVE,
      recommendationCloudId: recommendationCloudId,
      type: RecommendationType.LICENSING,
      subType: CustomRecommendationSubTypeEnum.AHB_RECOMMENDATION,
      isCustom: true,
      title: this.buildTitle(resource, savings, resourceType),
      description: this.buildDescription(resource, savings, resourceType),
      action: 'Enable Azure Hybrid Benefit to reduce licensing costs',
      variant: {
        resourceType,
        currentLicenseType: this.getCurrentLicenseType(resource, resourceType),
        recommendedLicenseType: this.getRecommendedLicenseType(resource, resourceType),
        monthlySavings: savings,
        currentMonthlyCost: currentCost,
        savingsBreakdown: {
          estimatedMonthlySaving: savings,
          calculationMethod: resourceType === 'WindowsVM' ? 'Windows Server license cost' : 'SQL Server license cost',
          baseLicenseCost: resourceType === 'WindowsVM' ? savings : savings,
        },
        eligibilityCheck: await this.checkEligibility(resource, integrationId),
        recommendationReason: `This ${resourceType} resource is eligible for Azure Hybrid Benefit and could save $${savings.toFixed(2)} per month by using your existing on-premises licenses.`,
        azureResourceDetails: {
          resourceId: resource.cloudId,
          resourceName: resource.name,
          resourceType: (resource.variant as any)?.type,
          location: resource.regionId,
          currentCost: currentCost.toFixed(2),
        },
      },
    } as any
    
    return recommendation
  }

  private async getCurrentCost(
    integrationId: number,
    resource: ResourceData,
  ): Promise<number> {
    try {
      const startDate = moment().utc().subtract(30, 'days').toDate();
      const endDate = moment().utc().toDate();

      const historicalData = await this.prisma.$queryRaw<
        { amountInUsd: number | null }[]
      >`
        SELECT AVG(cd."amountInUsd") AS "amountInUsd"
        FROM cloud_provider_driver.cost_daily cd
        JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
        WHERE LOWER(cd."cloudId") = LOWER(${resource.cloudId})
          AND cd."startDate" >= ${startDate}
          AND cd."endDate" <= ${endDate}
          AND ji."integrationId" = ${integrationId}
      `;

      const avgDailyCost = historicalData[0]?.amountInUsd ?? 0;
      const monthlyCost = avgDailyCost * 30;

      this.logger.debug({
        describe: 'getCurrentCost',
        cloudId: resource.cloudId,
        integrationId,
        avgDailyCost,
        monthlyCost
      });

      return monthlyCost;
    } catch (error) {
      this.logger.warn(`Failed to calculate currentCost for ${resource.cloudId}: ${error.message}`);
      return 0;
    }
  }
}