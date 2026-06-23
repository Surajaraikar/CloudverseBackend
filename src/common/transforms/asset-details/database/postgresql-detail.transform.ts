import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function DatabasePostgreSQLDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    cloudId,
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
    zoneId,
  } = resourceData
  return {
    DOMAIN_NAME: extractVariant('DOMAIN_NAME', provider, resourceData.variant),
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    MINOR_VERSION: extractVariant(
      'MINOR_VERSION',
      provider,
      resourceData.variant,
    ),
    STORAGE: extractVariant('STORAGE', provider, resourceData.variant),
    DB_USERNAME: extractVariant('DB_USERNAME', provider, resourceData.variant),
    DB_VERSION: extractVariant('DB_VERSION', provider, resourceData.variant),
    CREATED_ON: resourceCreatedTime,
    TIER: extractVariant('TIER', provider, resourceData.variant),
    FAMILY: extractVariant('FAMILY', provider, resourceData.variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.fullyQualifiedDomainName
        }
        default:
          return ''
      }
    }
    case 'MINOR_VERSION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.minorVersion
        }
        default:
          return ''
      }
    }
    case 'STORAGE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return `${variant?.storage?.storageSizeGB} GB`
        }
        default:
          return ''
      }
    }
    case 'DB_USERNAME': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.administratorLogin
        }
        default:
          return ''
      }
    }
    case 'DB_VERSION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.version
        }
        default:
          return ''
      }
    }
    case 'TIER': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.sku?.tier
        }
        default:
          return ''
      }
    }
    case 'FAMILY': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.sku?.name
        }
        default:
          return ''
      }
    }
  }
}
