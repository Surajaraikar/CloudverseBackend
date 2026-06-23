import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function DatabaseSQLInstanceDetailsTransform(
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
    DOMAIN_NAME: extractVariant('DOMAIN_NAME', provider, resourceData.variant),
    REGION: regionId,
    DB_USERNAME: extractVariant('DB_USERNAME', provider, resourceData.variant),
    DB_VERSION: extractVariant('DB_VERSION', provider, resourceData.variant),
    CREATED_ON: resourceCreatedTime,
    PUBLIC_NETWORK_ACCESS: extractVariant(
      'PUBLIC_NETWORK_ACCESS',
      provider,
      resourceData.variant,
    ),
    MINIMAL_TLS_VERSION: extractVariant(
      'MINIMAL_TLS_VERSION',
      provider,
      resourceData.variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.fullyQualifiedDomainName
        }
        default:
          return ''
      }
    }
    case 'DB_USERNAME': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.administratorLogin
        }
        default:
          return ''
      }
    }
    case 'DB_VERSION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.version
        }
        default:
          return ''
      }
    }
    case 'PUBLIC_NETWORK_ACCESS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.publicNetworkAccess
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
  }
}
