import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function SQLManagedInstanceDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    cloudId,
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    IDENTITY_TYPE: extractVariant(
      'IDENTITY_TYPE',
      provider,
      resourceData.variant,
    ),
    VCPU: extractVariant('VCPU', provider, resourceData.variant),
    COLLATION: extractVariant('COLLATION', provider, resourceData.variant),
    STORAGE_SIZE_IN_GB: extractVariant(
      'STORAGE_SIZE_IN_GB',
      provider,
      resourceData.variant,
    ),
    MINIMAL_TLS_VERSION: extractVariant(
      'MINIMAL_TLS_VERSION',
      provider,
      resourceData.variant,
    ),
    ADMINISTRATOR_LOGIN: extractVariant(
      'ADMINISTRATOR_LOGIN',
      provider,
      resourceData.variant,
    ),
    PUBLIC_DATA_ENDPOINT_ENABLED: extractVariant(
      'PUBLIC_DATA_ENDPOINT_ENABLED',
      provider,
      resourceData.variant,
    ),

    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'IDENTITY_TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.identity?.type
        }
        default:
          return ''
      }
    }
    case 'VCPU': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.vCores
        }
        default:
          return ''
      }
    }
    case 'COLLATION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.collation
        }
        default:
          return ''
      }
    }
    case 'STORAGE_SIZE_IN_GB': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.storageSizeInGB
        }
        default:
          return ''
      }
    }
    case 'MINIMAL_TLS_VERSION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.minimalTlsVersion
        }
        default:
          return ''
      }
    }
    case 'ADMINISTRATOR_LOGIN': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.administratorLogin
        }
        default:
          return ''
      }
    }
    case 'PUBLIC_DATA_ENDPOINT_ENABLED': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.publicDataEndpointEnabled ? 'Yes' : 'No'
        }
        default:
          return ''
      }
    }
  }
}
