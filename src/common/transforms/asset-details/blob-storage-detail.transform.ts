import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function BlobStorageDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    LEASE_STATE: extractVariant('LEASE_STATE', provider, resourceData.variant),
    LEASE_STATUS: extractVariant(
      'LEASE_STATUS',
      provider,
      resourceData.variant,
    ),
    PUBLIC_ACCESS: extractVariant(
      'PUBLIC_ACCESS',
      provider,
      resourceData.variant,
    ),
    DEFAULT_ENCRYPTION_SCOPE: extractVariant(
      'DEFAULT_ENCRYPTION_SCOPE',
      provider,
      resourceData.variant,
    ),
    TYPE: extractVariant('TYPE', provider, resourceData.variant),
    REGION: regionId,
    UPDATED_ON: extractVariant('UPDATED_ON', provider, resourceData.variant),
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'LEASE_STATE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.leaseState
        }
        default:
          return ''
      }
    }
    case 'LEASE_STATUS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.leaseStatus
        }
        default:
          return ''
      }
    }
    case 'PUBLIC_ACCESS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.publicAccess
        }
        default:
          return ''
      }
    }
    case 'DEFAULT_ENCRYPTION_SCOPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.defaultEncryptionScope
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.type
        }
        default:
          return ''
      }
    }
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.lastModifiedTime
        }
        default:
          return ''
      }
    }
  }
}
