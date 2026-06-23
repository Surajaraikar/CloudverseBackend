import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { SnapshotDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function CeSnapshotDetailTransform(
  resourceData: PrismaResourceDataDetail,
): SnapshotDetailInterface {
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
    SNAPSHOT_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    STORAGE_TIER: extractVariant('STORAGE_TIER', provider, variant),
    VOLUME_SIZE: extractVariant('VOLUME_SIZE', provider, variant)
      ? extractVariant('VOLUME_SIZE', provider, variant)?.toString() + ' GB'
      : '',
    ENCRYPTED: extractVariant('ENCRYPTED', provider, variant),
    SIZE: extractVariant('SIZE', provider, variant)
      ? extractVariant('SIZE', provider, variant)?.toString() + ' GB'
      : '',
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'STORAGE_TIER': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.StorageTier
        }
        case CloudProvider.DO: {
          return variant?.resource_type
        }
        case CloudProvider.AZURE: {
          return variant?.sku?.tier
        }
        case CloudProvider.ALC: {
          return variant?.category
        }
        default:
          return ''
      }
    }

    case 'VOLUME_SIZE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VolumeSize
        }
        case CloudProvider.DO: {
          return variant?.min_disk_size
        }
        case CloudProvider.AZURE: {
          return variant?.diskSizeGB
        }
        case CloudProvider.ALC: {
          return variant?.sourceDiskSize
        }
        default:
          return ''
      }
    }
    case 'ENCRYPTED': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Encrypted ? 'Encrypted' : 'Not Encrypted'
        }
        case CloudProvider.AZURE: {
          return variant?.encryption?.type
        }
        case CloudProvider.ALC: {
          return variant?.encrypted ? 'Encrypted' : 'Not Encrypted'
        }
        default:
          return ''
      }
    }
    case 'SIZE': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.size_gigabytes
        }
        default:
          return ''
      }
    }
  }
}
