import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function StorageFileDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData
  return {
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    SHARE_PROTO: extractVariant('SHARE_PROTO', provider, variant),
    INSTANCE_TYPE: extractVariant('INSTANCE_TYPE', provider, variant),
    AVAIL_CAPACITY: extractVariant('AVAIL_CAPACITY', provider, variant),
    EXPORT_LOCATION: extractVariant('EXPORT_LOCATION', provider, variant),
    ENCRYPTED: extractVariant('ENCRYPTED', provider, variant),
    THROUGHPUT_MODE: extractVariant('THROUGHPUT_MODE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'SHARE_PROTO': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.share_proto
        }
        case CloudProvider.AZURE: {
          return variant?.enabledProtocols
        }
        default:
          return ''
      }
    }
    case 'INSTANCE_TYPE': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.instanceType
        }
        default:
          return ''
      }
    }
    case 'AVAIL_CAPACITY': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.avail_capacity
        }
        case CloudProvider.AWS: {
          const size = variant?.SizeInBytes?.ValueInStandard
          return size ? `${size} Bytes` : ''
        }
        case CloudProvider.AZURE: {
          return variant?.shareQuota ? `${variant?.shareQuota / 1024} TiB` : ''
        }
        default:
          return ''
      }
    }
    case 'EXPORT_LOCATION': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.export_location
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
        default:
          return ''
      }
    }
    case 'THROUGHPUT_MODE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ThroughputMode
        }
        default:
          return ''
      }
    }
  }
}
