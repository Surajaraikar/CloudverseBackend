import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { BASED_RULE_TITLE, BASED_RULE_DESCRIPTION } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import _ from 'lodash'
import moment from 'moment'

@Injectable()
export class UnderutilizedS3Service extends GenerationBase {
  constructor() {
    super(ThresholdType.UnderutilizedPaaS, ThresholdCategoryEnum.UNDERUTILIZED_S3)
  }
  
  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const storageInfo = await this.getStorageInfo(resourceData)
    if (!storageInfo) return 0
  
    const currentMonthlyCost = await this.getCurrentCost(
      orgId,
      resourceData,
      storageInfo,
    )
  
    const recommendedPricing = await this.getStoragePricing(
      storageInfo.provider,
      storageInfo.location,
      storageInfo.recommendedStorageClass,
    )

    if (recommendedPricing) {
      const recommendedPricePerUnit = parseFloat(
        recommendedPricing.pricePerUnit.toString(),
      )

      const recommendedMonthlyCost =
        storageInfo.storageSizeGB * recommendedPricePerUnit
      const potentialSaving = currentMonthlyCost - recommendedMonthlyCost
  
      if (potentialSaving > 0) {
        return Math.round(potentialSaving * 100) / 100
      }
    }
  
    return 0
  }
  
  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    storageInfo?: any,
  ): Promise<number> {
    const info = storageInfo || (await this.getStorageInfo(resourceData))
    if (!info) return 0

    const currentPricing = await this.getStoragePricing(
      info.provider,
      info.location,
      info.currentStorageClass,
    )

    if (currentPricing) {
      const currentPricePerUnit = parseFloat(
        currentPricing.pricePerUnit.toString(),
      )
      return info.storageSizeGB * currentPricePerUnit
    }
    return 0
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.UNDERUTILIZED_S3) {
      const setting = await this.getSetting()
      const underutilizedS3Setting = setting[ThresholdCategoryEnum.UNDERUTILIZED_S3]
      if (underutilizedS3Setting && underutilizedS3Setting.length) {
        const age = underutilizedS3Setting.find(
          (item) => item.thresholdResource.type === ThresholdResourceEnum.S3_AGE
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
      const ALLOWED = new Set<ThresholdResourceEnum>([
        ThresholdResourceEnum.S3_UTILIZATION_RATE,
      ])
  
      const rules = setting.filter(
        (item) =>
          item.thresholdResource.status &&
          item.thresholdResource.type !== ThresholdResourceEnum.S3_AGE &&
          ALLOWED.has(item.thresholdResource.type)
      )
  
      return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
    } catch (error) {
      console.error('Error filtering Underutilized S3 rules:', error)
      return []
    }
  }

  async getStorageInfo(resourceData: ResourceData) {
    const jobInfo = await this.prisma.jobInfo.findUnique({
      where: { id: resourceData.jobInfoId },
      include: { integration: true }
    })
    
    if (!jobInfo?.integration?.provider) return null

    const variant = resourceData.variant as any
    const provider = jobInfo.integration.provider
    
    // Extract location from region mapping (multi-cloud)
    const location = this.getLocationFromRegion(resourceData.regionId, provider)
    
    // Determine current and recommended storage class (provider-specific)
    const currentStorageClass = this.getCurrentStorageClass(variant, provider)
    const recommendedStorageClass = this.getRecommendedStorageClass(currentStorageClass, provider)
    
    // Estimate storage size from variant data
    const storageSizeGB = this.getStorageSize(variant)

    return {
      provider,
      location,
      currentStorageClass,
      recommendedStorageClass,
      storageSizeGB,
    }
  }

  private getLocationFromRegion(regionId: string, provider: CloudProvider): string {
    // AWS regions
    const awsRegions = {
      'us-east-1': 'US East (N. Virginia)',
      'us-east-2': 'US East (Ohio)',
      'us-west-1': 'US West (N. California)',
      'us-west-2': 'US West (Oregon)',
      'eu-west-1': 'EU (Ireland)',
      'eu-west-2': 'EU (London)',
      'eu-west-3': 'EU (Paris)',
      'eu-central-1': 'EU (Frankfurt)',
      'eu-north-1': 'EU (Stockholm)',
      'ap-southeast-1': 'Asia Pacific (Singapore)',
      'ap-southeast-2': 'Asia Pacific (Sydney)',
      'ap-northeast-1': 'Asia Pacific (Tokyo)',
      'ap-northeast-2': 'Asia Pacific (Seoul)',
      'ap-northeast-3': 'Asia Pacific (Osaka)',
      'ap-south-1': 'Asia Pacific (Mumbai)',
      'ca-central-1': 'Canada (Central)',
      'sa-east-1': 'South America (São Paulo)',
    }
    
    // Azure regions
    const azureRegions = {
      'eastus': 'East US',
      'eastus2': 'East US 2',
      'westus': 'West US',
      'westus2': 'West US 2',
      'westus3': 'West US 3',
      'centralus': 'Central US',
      'northcentralus': 'North Central US',
      'southcentralus': 'South Central US',
      'westcentralus': 'West Central US',
      'westeurope': 'West Europe',
      'northeurope': 'North Europe',
      'francecentral': 'France Central',
      'germanywestcentral': 'Germany West Central',
      'norwayeast': 'Norway East',
      'switzerlandnorth': 'Switzerland North',
      'uksouth': 'UK South',
      'ukwest': 'UK West',
      'eastasia': 'East Asia',
      'southeastasia': 'Southeast Asia',
      'australiaeast': 'Australia East',
      'australiasoutheast': 'Australia Southeast',
      'centralindia': 'Central India',
      'southindia': 'South India',
      'westindia': 'West India',
      'japaneast': 'Japan East',
      'japanwest': 'Japan West',
      'koreacentral': 'Korea Central',
      'koreasouth': 'Korea South',
      'brazilsouth': 'Brazil South',
      'canadacentral': 'Canada Central',
      'canadaeast': 'Canada East',
    }
    
    // GCP regions
    const gcpRegions = {
      'us-central1': 'Iowa',
      'us-east1': 'South Carolina',
      'us-east4': 'Northern Virginia',
      'us-west1': 'Oregon',
      'us-west2': 'Los Angeles',
      'us-west3': 'Salt Lake City',
      'us-west4': 'Las Vegas',
      'europe-west1': 'Belgium',
      'europe-west2': 'London',
      'europe-west3': 'Frankfurt',
      'europe-west4': 'Netherlands',
      'europe-west6': 'Zurich',
      'europe-north1': 'Finland',
      'europe-central2': 'Warsaw',
      'asia-east1': 'Taiwan',
      'asia-east2': 'Hong Kong',
      'asia-northeast1': 'Tokyo',
      'asia-northeast2': 'Osaka',
      'asia-northeast3': 'Seoul',
      'asia-south1': 'Mumbai',
      'asia-southeast1': 'Singapore',
      'asia-southeast2': 'Jakarta',
      'australia-southeast1': 'Sydney',
      'australia-southeast2': 'Melbourne',
      'northamerica-northeast1': 'Montreal',
      'southamerica-east1': 'São Paulo',
    }

    if (provider === CloudProvider.AWS) {
      return awsRegions[regionId] || 'US East (N. Virginia)'
    }
    
    if (provider === CloudProvider.AZURE) {
      return azureRegions[regionId] || 'East US'
    }
    
    if (provider === CloudProvider.GCP) {
      return gcpRegions[regionId] || 'Iowa'
    }

    // Fallback for unknown providers
    return awsRegions[regionId] || 'US East (N. Virginia)'
  }

  private getCurrentStorageClass(variant: any, provider: CloudProvider): string {
    let parsedVariant = variant
    if (typeof variant === 'string') {
      try {
        parsedVariant = JSON.parse(variant)
      } catch (error) {
        return this.getDefaultStorageClass(provider)
      }
    }
  
    // Check for explicit storage class/tier/access tier
    if (parsedVariant?.storageClass) return parsedVariant.storageClass
    if (parsedVariant?.tier) return parsedVariant.tier
    if (parsedVariant?.accessTier) return parsedVariant.accessTier
    if (parsedVariant?.access_tier) return parsedVariant.access_tier
    
    // Extract container/bucket name for pattern-based detection
    const containerName = parsedVariant?.Name || parsedVariant?.name || parsedVariant?.containerName || ''
    
    // Provider-specific pattern detection
    if (provider === CloudProvider.AWS) {
      if (containerName.includes('archive')) return 'Archive'
      if (containerName.includes('glacier')) return 'Archive'
      if (containerName.includes('backup')) return 'General Purpose'
      return 'General Purpose'
    }
    
    if (provider === CloudProvider.AZURE) {
      if (containerName.includes('archive')) return 'Archive'
      if (containerName.includes('cold')) return 'Cold'
      if (containerName.includes('cool')) return 'Cool'
      return 'Hot'
    }
    
    if (provider === CloudProvider.GCP) {
      if (containerName.includes('archive')) return 'Archive'
      if (containerName.includes('coldline')) return 'Coldline'
      if (containerName.includes('nearline')) return 'Nearline'
      return 'Standard'
    }

    // Fallback for unknown providers
    return this.getDefaultStorageClass(provider)
  }

  private getRecommendedStorageClass(currentClass: string, provider: CloudProvider): string {
    if (provider === CloudProvider.AWS) {
      const awsOptimizationMap = {
        'General Purpose': 'Infrequent Access',
        'Standard': 'Infrequent Access',
        'Infrequent Access': 'Archive',
        'Standard-IA': 'Archive',
        'Archive': 'Archive', // Already optimized
        'Glacier': 'Archive',
      }
      return awsOptimizationMap[currentClass] || 'Infrequent Access'
    }
    
    if (provider === CloudProvider.AZURE) {
      const azureOptimizationMap = {
        'Hot': 'Cool',
        'Cool': 'Cold',
        'Cold': 'Archive',
        'Archive': 'Archive', // Already optimized
      }
      return azureOptimizationMap[currentClass] || 'Cool'
    }
    
    if (provider === CloudProvider.GCP) {
        const gcpOptimizationMap = {
          'Standard': 'NEARLINE',      
          'STANDARD': 'NEARLINE',      
          'Nearline': 'COLDLINE',      
          'NEARLINE': 'COLDLINE',     
          'Coldline': 'ARCHIVE',       
          'COLDLINE': 'ARCHIVE',      
          'Archive': 'ARCHIVE',        // Already optimized
          'ARCHIVE': 'ARCHIVE',        // Already optimized
        }
        return gcpOptimizationMap[currentClass] || 'NEARLINE'
    }

    // Fallback for unknown providers
    return 'Infrequent Access'
  }

  private getDefaultStorageClass(provider: CloudProvider): string {
    if (provider === CloudProvider.AWS) {
      return 'General Purpose'
    }
    
    if (provider === CloudProvider.AZURE) {
      return 'Hot'
    }
    
    if (provider === CloudProvider.GCP) {
      return 'Standard'
    }

    // Fallback for unknown providers
    return 'General Purpose'
  }

  private getStorageSize(variant: any): number {
    let parsedVariant = variant
    if (typeof variant === 'string') {
      try {
        parsedVariant = JSON.parse(variant)
      } catch (error) {
        return 100
      }
    }
  
    // Try to extract size from various possible fields
    if (parsedVariant?.size) return parsedVariant.size
    if (parsedVariant?.sizeBytes) return Math.round(parsedVariant.sizeBytes / (1024 * 1024 * 1024))
    if (parsedVariant?.storageSizeGB) return parsedVariant.storageSizeGB
    if (parsedVariant?.quotaInGB) return parsedVariant.quotaInGB
    if (parsedVariant?.capacityGB) return parsedVariant.capacityGB
    
    // Pattern-based size estimation
    const containerName = parsedVariant?.Name || parsedVariant?.name || parsedVariant?.containerName || ''
    
    if (containerName.includes('log')) return 50
    if (containerName.includes('backup')) return 200
    if (containerName.includes('archive')) return 500
    if (containerName.includes('data')) return 300
    if (containerName.includes('media')) return 150
    
    return 100 // Default size
  }

  async getStoragePricing(provider: CloudProvider, location: string, storageClass: string) {
    return this.prisma.storagePricing.findFirst({
      where: {
        provider,
        location: {
          contains: location,
        },
        storageClass,
        productFamily: 'Storage',
      },
      orderBy: {
        effectiveDate: 'desc',
      },
    })
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const storageInfo = await this.getStorageInfo(resourceData)
    
    if (storageInfo) {
      const title = BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_S3]?.RUNNING
      
      if (title) {
        return StringUtils.replaceString(title, {
          '{{cost}}': `$${potentialSaving}/month`,
          '{{cloudId}}': resourceData.cloudId,
          '{{action}}': `${storageInfo.currentStorageClass} → ${storageInfo.recommendedStorageClass}`,
        })
      }
    }
    
    // Provider-specific service names
    const serviceName = this.getServiceName(storageInfo?.provider)
    const bucketName = resourceData.cloudId
    const migrationPath = storageInfo ? 
      `${storageInfo.currentStorageClass} → ${storageInfo.recommendedStorageClass}` : 
      'to cheaper storage class'
    
    return `Migrate ${serviceName} ${migrationPath} for $${potentialSaving}/month savings on '${bucketName}'`
  }

  private getServiceName(provider?: CloudProvider): string {
    if (provider === CloudProvider.AWS) {
      return 'S3'
    }
    
    if (provider === CloudProvider.AZURE) {
      return 'Blob Storage'
    }
    
    if (provider === CloudProvider.GCP) {
      return 'Cloud Storage'
    }

    // Fallback for unknown providers
    return 'Storage'
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    const jobInfo = await this.prisma.jobInfo.findUnique({
      where: { id: resourceData.jobInfoId },
      include: { integration: true }
    })
    
    const provider = jobInfo?.integration?.provider
    
    if (provider === CloudProvider.AWS) {
      return RECOMMENDATION_ACTION_ENUM.S3_RIGHTSIZE
    }
    
    if (provider === CloudProvider.AZURE) {
      return RECOMMENDATION_ACTION_ENUM.BLOB_STORAGE_RIGHTSIZE
    }
    
    if (provider === CloudProvider.GCP) {
      return RECOMMENDATION_ACTION_ENUM.GCS_RIGHTSIZE
    }

    // Fallback for unknown providers
    return RECOMMENDATION_ACTION_ENUM.S3_RIGHTSIZE
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_S3
  }
}