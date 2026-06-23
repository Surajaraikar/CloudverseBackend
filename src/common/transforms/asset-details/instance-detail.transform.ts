import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { InstanceDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail.d'

export default function CeInstanceDetailTransform(
  resourceData: PrismaResourceDataDetail,
): InstanceDetailInterface {
  const {
    cloudId,
    zoneId,
    regionId,
    createdBy,
    updatedBy,
    resourceCreatedTime,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    INSTANCE_ID: cloudId,
    VCPU: extractVariant('VCPU', provider, variant),
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    MEMORY: extractVariant('MEMORY', provider, variant),
    CPU_PLATFORM: extractVariant('CPU_PLATFORM', provider, variant),
    MACHINE_TYPE: extractVariant('MACHINE_TYPE', provider, variant),
    DELETION_PROTECTION: extractVariant(
      'DELETION_PROTECTION',
      provider,
      variant,
    ),
    LAST_STARTED: extractVariant('LAST_STARTED', provider, variant),
  }
}

export const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VCPU': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CpuOptions?.CoreCount
        }
        case CloudProvider.HUAWEI: {
          return variant?.flavor?.vcpus
        }
        case CloudProvider.ALC: {
          return variant?.cpuOptions?.coreCount
        }
        case CloudProvider.GCP: {
          return variant?.cvtMachineTypeInfo?.guestCpus
        }
        case CloudProvider.TCC: {
          return variant?.CPU
        }
        default:
          return ''
      }
    }

    case 'MEMORY': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.memory?.toString()
        }
        case CloudProvider.HUAWEI: {
          return variant?.flavor?.ram?.toString()
        }
        case CloudProvider.ALC: {
          return variant?.memory?.toString()
        }
        case CloudProvider.TCC: {
          return variant?.Memory.toString()
        }
        case CloudProvider.GCP: {
          const memoryMb = variant?.cvtMachineTypeInfo?.memoryMb
            ? [variant.cvtMachineTypeInfo.memoryMb, 'MB'].join(' ')
            : ''
          return memoryMb
        }
        default:
          return ''
      }
    }

    case 'CPU_PLATFORM': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PlatformDetails
        }
        case CloudProvider.GCP: {
          return variant?.cpuPlatform
        }
        case CloudProvider.AZURE: {
          return variant?.storageProfile?.osDisk?.osType
        }
        case CloudProvider.HUAWEI: {
          return variant?.flavor?.ram?.toString()
        }
        case CloudProvider.ALC: {
          return variant?.OSType
        }
        default:
          return ''
      }
    }

    case 'MACHINE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.InstanceType
        }
        case CloudProvider.GCP: {
          const machineTypeTemp = variant?.machineType.split('/')
          return (
            machineTypeTemp.length > 0 &&
            machineTypeTemp[machineTypeTemp.length - 1]
          )
        }
        case CloudProvider.AZURE: {
          return variant?.hardwareProfile?.vmSize
        }
        case CloudProvider.DO: {
          return variant?.size_slug
        }
        case CloudProvider.HUAWEI: {
          return variant?.flavor?.name
        }
        case CloudProvider.ALC: {
          return variant?.instanceType
        }
        case CloudProvider.TCC: {
          return variant?.InstanceType
        }
        default:
          return ''
      }
    }

    case 'DELETION_PROTECTION': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.deletionProtection
        }
        case CloudProvider.ALC: {
          return variant?.deletionProtection
        }
        default:
          return ''
      }
    }

    case 'LAST_STARTED': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.lastStartTimestamp
        }
        case CloudProvider.AWS: {
          return variant?.UsageOperationUpdateTime
        }
        case CloudProvider.HUAWEI: {
          return variant?.['OS-SRV-USG:launched_at']
        }
        case CloudProvider.ALC: {
          return variant?.startTime
        }
        default:
          return ''
      }
    }
  }
}
