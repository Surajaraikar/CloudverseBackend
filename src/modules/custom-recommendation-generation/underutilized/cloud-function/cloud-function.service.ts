import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'

const MEMORY_TIERS_MB = {
  [CloudProvider.AWS]: [128, 256, 512, 1024, 1536, 2048, 3072, 4096, 8192],
  [CloudProvider.GCP]: [128, 256, 512, 1024, 2048, 4096, 8192],
  [CloudProvider.AZURE]: [128, 256, 512, 1024, 1536, 1792, 2048, 3072, 4096, 6144, 8192, 10240, 14336],
}

const LAMBDA_MEMORY_TO_EC2: Record<number, string> = {
  128:  't3a.nano',
  256:  't3a.micro',
  512:  't3a.small',
  1024: 't3a.medium',
  1536: 't3a.large',
  2048: 't3a.large',
  3072: 't3a.xlarge',
  4096: 't3a.2xlarge',
  8192: 'm5a.2xlarge',
}

@Injectable()
export class UnderutilizedCloudFunctionService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_CLOUD_FUNCTION
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const usageWithCostAndDownsizing = await this.getUsageWithCostAndDownsizing(resourceData)
    this.logger.log({
      describe: 'UnderutilizedCF:getUsageWithCostAndDownsizing',
      resourceDataId: resourceData.id,
      cloudId: resourceData.cloudId,
      usageWithCostAndDownsizing,
    })
  
    if (usageWithCostAndDownsizing) {
      const currentPricing = await this.getCurrentCost(orgId, resourceData, usageWithCostAndDownsizing)
      const downStepMemoryPricing =
        usageWithCostAndDownsizing.memory.hourlyCost *
        usageWithCostAndDownsizing.memory.downsizedUnit *
        this.getProviderHoursInMonth(resourceData)
      const saving = currentPricing - downStepMemoryPricing
      this.logger.log({
        describe: 'UnderutilizedCF:pricing',
        resourceDataId: resourceData.id,
        currentPricing,
        downStepMemoryPricing,
        saving,
      })
      return saving > 0 ? Math.round(saving * 100) / 100 : 0
    }
    this.logger.warn({
      describe: 'UnderutilizedCF:no_usageWithCostAndDownsizing',
      resourceDataId: resourceData.id,
    })
    return 0
  }  

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    usageWithCostAndDownsizing?: any,
  ): Promise<number> {
    const usageType = usageWithCostAndDownsizing || (await this.getUsageWithCostAndDownsizing(resourceData))
    if (usageType) {
      const currentMemoryPricing =
        usageType.memory.hourlyCost *
        usageType.memory.currentUnit *
        this.getProviderHoursInMonth(resourceData)
      return currentMemoryPricing
    }
    return 0
  }

  async getUsageWithCostAndDownsizing(resourceData: ResourceData) {
    const usageWithCost = await this.getUsageWithCost(resourceData)
    if (!usageWithCost) return null
    const provider = await this.getProvider(resourceData)
    const providerTiers = MEMORY_TIERS_MB[provider] || MEMORY_TIERS_MB[CloudProvider.AWS]
    const downStepMemory = providerTiers
      .filter((mem) => mem < usageWithCost.memory.currentUnit)
      .sort((a, b) => b - a)[0]
    if (!downStepMemory) return null

    return {
      memory: {
        ...usageWithCost.memory,
        downsizedUnit: downStepMemory,
      },
    }
  }

  async getUsageType(resourceData: ResourceData) {
    const v: any = typeof resourceData.variant === 'string'
      ? JSON.parse(resourceData.variant)
      : resourceData.variant;
  
    const provisionedMemory = Number(
      v?.memoryMb ?? v?.memory_mb ??           // Common field
      v?.MemorySize ??                         // AWS Lambda
      v?.availableMemoryMb ??                  // GCP Cloud Function
      v?.memoryInMb ??                         // Azure Function
      128
    );
    const avgUsedMemory = Number(
      v?.avgUsedMemoryMb ?? v?.avg_memory_mb ?? // Common field (from metrics)
      v?.AvgUsedMemorySize ??                   
      provisionedMemory
    );

    return {
      memory: {
        name: 'CloudFunction-Memory',
        unit: 'MB',
        currentUnit: provisionedMemory,
        avgUtil: avgUsedMemory,
      },
    };
  }
  
  async getPricingInstanceTypeName(resourceData: ResourceData): Promise<string | null> {
    const v: any = typeof resourceData.variant === 'string'
      ? JSON.parse(resourceData.variant)
      : resourceData.variant
  
    const memoryMb =
      Number(v?.memoryMb ?? v?.memory_mb ?? v?.MemorySize ?? v?.availableMemoryMb ?? v?.memoryInMb ?? 0)
  
    if (!memoryMb) return null
  
    const instanceTypeName = LAMBDA_MEMORY_TO_EC2[memoryMb]
    return instanceTypeName ?? null
  }  

  async getUsageWithCost(resourceData: ResourceData): Promise<any | null> {
    const usageType = await this.getUsageType(resourceData)
    if (!usageType) return null
    const provider = await this.getProvider(resourceData)
  
    const instanceTypeName = await this.getPricingInstanceTypeName(resourceData)
  
    const memoryPricing = await this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider,
        regionId: resourceData.regionId,
        ...(instanceTypeName && { name: instanceTypeName }),
      },
    })
  
    return {
      memory: {
        ...usageType.memory,
        hourlyCost: memoryPricing?.hourlyCost ?? this.getProviderHourlyFallback(provider),
      },
    }
  }  

  private async getProvider(resourceData: ResourceData): Promise<CloudProvider> {
    const jobInfo = await this.prisma.jobInfo.findUnique({
      where: { id: resourceData.jobInfoId },
      include: { integration: true }
    })
    return jobInfo?.integration?.provider ?? CloudProvider.AWS
  }  

  private getProviderHourlyFallback(provider: CloudProvider): number {
    switch (provider) {
      case CloudProvider.AWS: return 0.00001667
      case CloudProvider.GCP: return 0.000011
      case CloudProvider.AZURE: return 0.000016
      default: return 0.00001667
    }
  }

  private getProviderHoursInMonth(resourceData: ResourceData): number {
    return 730
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const usageWithCostAndDownsizing = await this.getUsageWithCostAndDownsizing(resourceData)
    const title = BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_CLOUD_FUNCTION].RUNNING
  
    const fromMemory = usageWithCostAndDownsizing?.memory?.currentUnit ?? ''
    const toMemory = usageWithCostAndDownsizing?.memory?.downsizedUnit ?? ''
  
    return StringUtils.replaceString(title, {
      '{{cost}}': `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
      '{{fromMemory}}': String(fromMemory),
      '{{toMemory}}': String(toMemory),
    })
  }  

  async getAction(resourceData: ResourceData): Promise<string> {
    const provider = await this.getProvider(resourceData)
    const action = RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_CLOUD_FUNCTION
    return action
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_CLOUD_FUNCTION
  }
}