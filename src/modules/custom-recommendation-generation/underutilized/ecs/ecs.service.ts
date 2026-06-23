import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import { CloudProvider } from '@prisma/client'
import { AWS_HOURS_IN_MONTH } from '@common/constants/threshold.constant'

const PROVISIONED_MAPPING = {
  CPU: {
    256: {
      name: '0.25',
      allowedMemory: [512, 1024, 2048],
    },
    512: {
      name: '0.5',
      allowedMemory: [1024, 2048, 3072, 4096],
    },
    1024: {
      name: '1',
      allowedMemory: [2048, 3072, 4096, 8192],
    },
    2048: {
      name: '2',
      allowedMemory: [4096, 8192, 16384],
    },
    4096: {
      name: '4',
      allowedMemory: [8192, 16384, 30720],
    },
    8192: {
      name: '8',
      allowedMemory: [16384, 30720, 32768, 61440],
    },
    16384: {
      name: '16',
      allowedMemory: [32768, 61440, 122880],
    },
  },
  MEMORY: {
    512: '0.5',
    1024: '1',
    2048: '2',
    3072: '3',
    4096: '4',
    8192: '8',
    16384: '16',
    30720: '30',
    32768: '32',
    61440: '60',
    122880: '120',
  },
}
const PLATFORM_MAPPING = {
  EPHEMERAL_STORAGE: {
    name: 'Fargate-EphemeralStorage-GB-Hours',
    unit: 'per GB per hour',
  },
  LINUX_X86_64: {
    memory: {
      name: 'Fargate-GB-Hours',
      unit: 'per GB per hour',
    },
    cpu: {
      name: 'Fargate-vCPU-Hours:perCPU',
      unit: 'per vCPU per hour',
    },
  },
  WINDOWS_X86_64: {
    cpu: {
      name: 'Fargate-Windows-OS-Hours:perCPU',
      unit: 'per vCPU per hour',
    },
    memory: {
      name: 'Fargate-Windows-GB-Hours',
      unit: 'per GB per hour',
    },
  },
  LINUX_ARM: {
    memory: {
      name: 'Fargate-ARM-GB-Hours',
      unit: 'per GB per hour',
    },
    cpu: {
      name: 'Fargate-ARM-vCPU-Hours:perCPU',
      unit: 'per vCPU per hour',
    },
  },
  ECS_ANYWHERE: {
    name: 'ECS-Anywhere-Instance-hours',
    unit: 'per instance per hour',
  },
}

@Injectable()
export class UnderutilizedECSService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_ECS,
    )
  }
  // https://aws.amazon.com/fargate/pricing/
  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const usageTypeWithCostAndDownsizing =
      await this.getUsageTypeWithCostAndDownsizing(resourceData)
    if (usageTypeWithCostAndDownsizing) {
      const currentPricing = await this.getCurrentCost(
        orgId,
        resourceData,
        usageTypeWithCostAndDownsizing,
      )
      const downStepCpuPricing =
        usageTypeWithCostAndDownsizing.cpu.hourlyCost *
        usageTypeWithCostAndDownsizing.cpu.downsizedUnit *
        AWS_HOURS_IN_MONTH
      const downStepMemoryPricing =
        usageTypeWithCostAndDownsizing.memory.hourlyCost *
        usageTypeWithCostAndDownsizing.memory.downsizedUnit *
        AWS_HOURS_IN_MONTH
      const saving = currentPricing - downStepCpuPricing - downStepMemoryPricing
      if (saving > 0) {
        return Math.round(saving / 1024) // Because hourly cost is based on 1 vCPU / GB = 1024 unit
      }
    }

    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    usageTypeWithCostAndDownsizing?: any,
  ): Promise<number> {
    const usageType =
      usageTypeWithCostAndDownsizing ||
      (await this.getUsageTypeWithCostAndDownsizing(resourceData))

    if (usageType) {
      const currentCpuPricing =
        usageType.cpu.hourlyCost *
        usageType.cpu.currentUnit *
        AWS_HOURS_IN_MONTH
      const currentMemoryPricing =
        usageType.memory.hourlyCost *
        usageType.memory.currentUnit *
        AWS_HOURS_IN_MONTH

      return currentCpuPricing + currentMemoryPricing
    }
    return 0
  }

  async getUsageTypeWithCostAndDownsizing(resourceData: ResourceData) {
    const usageTypeWithCost = await this.getUsageTypeWithCost(resourceData)

    if (!usageTypeWithCost) return null
    const downStepCpu = Object.keys(PROVISIONED_MAPPING.CPU)
      .map(Number)
      .sort((a, b) => b - a)
      .find((key) => key < usageTypeWithCost.cpu.currentUnit)
    if (!downStepCpu) return null

    const downStepMemory = PROVISIONED_MAPPING.CPU[downStepCpu]?.allowedMemory
      .sort((a, b) => b - a)
      .find((key) => key < usageTypeWithCost.memory.currentUnit)
    if (!downStepMemory) return null

    const usageTypeWithCostAndDownsizing = {
      cpu: {
        ...usageTypeWithCost.cpu,
        downsizedUnit: downStepCpu,
      },
      memory: {
        ...usageTypeWithCost.memory,
        downsizedUnit: downStepMemory,
      },
    }

    return usageTypeWithCostAndDownsizing
  }

  async getUsageType(resourceData: ResourceData) {
    const taskDefinitionArn = (resourceData.variant as any)?.taskDefinition
    if (!taskDefinitionArn) return null

    const taskDefinition = await this.prisma.resourceData.findFirst({
      where: {
        cloudId: taskDefinitionArn,
      },
    })
    if (!taskDefinition) return null

    let platform = PLATFORM_MAPPING.LINUX_X86_64
    switch ((resourceData.variant as any)?.platformFamily) {
      case 'Linux':
        if (!taskDefinition.variant) break
        if (!(taskDefinition.variant as any).runtimePlatform) break
        if (
          (taskDefinition.variant as any).runtimePlatform.cpuArchitecture ===
          'ARM'
        ) {
          platform = PLATFORM_MAPPING.LINUX_ARM
        }
        break
      default:
        platform = PLATFORM_MAPPING.WINDOWS_X86_64
        break
    }

    const usageType = {
      cpu: {
        ...platform.cpu,
        currentUnit: (taskDefinition.variant as any)?.cpu.toString(),
      },
      memory: {
        ...platform.memory,
        currentUnit: (taskDefinition.variant as any)?.memory.toString(),
      },
    }

    return usageType
  }

  async getUsageTypeWithCost(resourceData: ResourceData): Promise<any | null> {
    const usageType = await this.getUsageType(resourceData)
    if (!usageType) return null

    const provisionedCpu = await this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: CloudProvider.AWS,
        regionId: resourceData.regionId,
        name: {
          contains: usageType.cpu.name,
        },
      },
    })

    const provisionedMemory = await this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: CloudProvider.AWS,
        regionId: resourceData.regionId,
        name: {
          contains: usageType.memory.name,
        },
      },
    })

    const usageTypeWithCost = {
      cpu: {
        ...usageType.cpu,
        hourlyCost: provisionedCpu.hourlyCost,
      },
      memory: {
        ...usageType.memory,
        hourlyCost: provisionedMemory.hourlyCost,
      },
    }

    return usageTypeWithCost
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const usageTypeWithCostAndDownsizing =
      await this.getUsageTypeWithCostAndDownsizing(resourceData)

    const title =
      BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_ECS].RUNNING
    const txt = StringUtils.replaceString(title, {
      '{{cost}}': `$${potentialSaving} / Month`,
      '{{cloudId}}': resourceData.cloudId,
      '{{cpu}}': usageTypeWithCostAndDownsizing.cpu.downsizedUnit,
      '{{memory}}': usageTypeWithCostAndDownsizing.memory.downsizedUnit,
    })

    return txt
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_ECS
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_ECS
  }
}
