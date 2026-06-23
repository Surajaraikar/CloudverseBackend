import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ImageDetailInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function CeImageDetailTransform(
  resourceData: PrismaResourceDataDetail,
): ImageDetailInterface {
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
  const isPublic = extractVariant('PUBLIC', provider, variant)
  return {
    IMAGE_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    IMAGE_TYPE: extractVariant('IMAGE_TYPE', provider, variant),
    PLATFORM: extractVariant('PLATFORM', provider, variant),
    PUBLIC: isPublic != '' && isPublic == true ? 'Yes' : 'No',
    HYPERVISOR: extractVariant('HYPERVISOR', provider, variant),
    ARCHITECTURE: extractVariant('ARCHITECTURE', provider, variant),
    SIZE: extractVariant('SIZE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'IMAGE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ImageType
        }
        case CloudProvider.DO: {
          return variant?.type
        }
        case CloudProvider.GCP: {
          return variant?.sourceType
        }
        case CloudProvider.HUAWEI: {
          return variant?.['__os_type']
        }
        // case CloudProvider.ALC: {
        //   return variant?.OSType
        // }
        case CloudProvider.TCC: {
          return variant?.ImageType
        }
        default:
          return ''
      }
    }

    case 'PLATFORM': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PlatformDetails
        }
        case CloudProvider.DO: {
          return variant?.distribution
        }
        case CloudProvider.GCP: {
          const licenses = variant?.licenses?.toString()?.split('/')
          return licenses.length > 0 && licenses.pop()
        }
        case CloudProvider.AZURE: {
          return variant?.storageProfile?.osDisk?.osType
        }
        case CloudProvider.HUAWEI: {
          return variant?.['__platform']
        }
        case CloudProvider.ALC: {
          return variant?.platform
        }
        case CloudProvider.TCC: {
          return variant?.Platform
        }
        default:
          return ''
      }
    }

    case 'PUBLIC': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Public
        }
        case CloudProvider.DO: {
          return variant?.public
        }
        case CloudProvider.ALC: {
          return variant?.isPublic
        }
        case CloudProvider.TCC: {
          return variant?.ImageType === 'PUBLIC_IMAGE'
        }
        case CloudProvider.HUAWEI: {
          return variant?.['__imagetype'] == 'public'
        }
        default:
          return ''
      }
    }

    case 'HYPERVISOR': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Hypervisor
        }
        case CloudProvider.AZURE: {
          return variant?.hyperVGeneration
        }
        default:
          return ''
      }
    }
    case 'ARCHITECTURE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Architecture
        }
        case CloudProvider.ALC: {
          return variant?.architecture
        }
        case CloudProvider.TCC: {
          return variant?.Architecture
        }
        default:
          return ''
      }
    }
    //TODO: format to GB
    case 'SIZE': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.size_gigabytes
        }
        case CloudProvider.GCP: {
          return variant?.archiveSizeBytes
        }
        case CloudProvider.HUAWEI: {
          return variant?.['__image_size']
        }
        case CloudProvider.ALC: {
          return variant?.size
        }
        case CloudProvider.TCC: {
          return variant?.ImageSize
        }
        default:
          return ''
      }
    }
  }
}
