import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { VolumeDetailInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function CeVolumeDetailTransform(
  resourceData: PrismaResourceDataDetail,
): VolumeDetailInterface {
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
    VOLUME_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    ENCRYPTED: extractVariant('ENCRYPTED', provider, variant),
    SIZE: extractVariant('SIZE', provider, variant)
      ? extractVariant('SIZE', provider, variant)?.toString() + ' GB'
      : null,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ENCRYPTED': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Encrypted ? 'Encrypted' : 'Not encrypted'
        }
        case CloudProvider.AZURE: {
          return variant?.encryption?.type ? 'Encrypted' : 'Unencrypted'
        }
        case CloudProvider.HUAWEI: {
          return variant?.encrypted ? 'Encrypted' : 'Unencrypted'
        }
        case CloudProvider.ALC: {
          return variant?.encrypted ? 'Encrypted' : 'Unencrypted'
        }
        case CloudProvider.TCC: {
          return variant?.Encrypt ? 'Encrypted' : 'Unencrypted'
        }
        default:
          return ''
      }
    }
    case 'SIZE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Size
        }
        case CloudProvider.GCP: {
          return variant?.sizeGb
        }
        case CloudProvider.DO: {
          return variant?.size_gigabytes
        }
        case CloudProvider.AZURE: {
          return variant?.diskSizeGB
        }
        case CloudProvider.HUAWEI: {
          return variant?.size
        }
        case CloudProvider.ALC: {
          return variant?.size
        }
        case CloudProvider.TCC: {
          return variant?.DiskSize
        }
        default:
          return ''
      }
    }
  }
}
