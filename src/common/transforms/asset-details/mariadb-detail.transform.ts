import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { TccDatabaseMariaDbInstanceInterface } from '@common/interfaces/tencent/tcc-mariadb-instance.interface'

export default function MariaDbDetailsTransform(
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
    PORT: extractVariant('PORT', provider, resourceData.variant),
    VCPU: extractVariant('VCPU', provider, resourceData.variant),
    MEMORY: extractVariant('MEMORY', provider, resourceData.variant),
    DB_USERNAME: extractVariant('DB_USERNAME', provider, resourceData.variant),
    DB_TYPE: extractVariant('DB_TYPE', provider, resourceData.variant),
    DB_VERSION: extractVariant('DB_VERSION', provider, resourceData.variant),
    INSTANCE_ID: cloudId,
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    TIER: extractVariant('TIER', provider, resourceData.variant),
    FAMILY: extractVariant('FAMILY', provider, resourceData.variant),
    CAPACITY: extractVariant('CAPACITY', provider, resourceData.variant),
    DOMAIN_NAME: extractVariant('DOMAIN_NAME', provider, resourceData.variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'PORT': {
      switch (provider) {
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMariaDbInstanceInterface)?.Vport
        }
        default:
          return ''
      }
    }
    case 'VCPU': {
      switch (provider) {
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMariaDbInstanceInterface)?.Cpu
        }
        default:
          return ''
      }
    }
    case 'MEMORY': {
      switch (provider) {
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMariaDbInstanceInterface).Memory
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
    case 'DB_TYPE': {
      switch (provider) {
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMariaDbInstanceInterface)?.DbEngine
        }
        default:
          return ''
      }
    }
    case 'DB_VERSION': {
      switch (provider) {
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMariaDbInstanceInterface)?.DbVersion
        }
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
          return variant?.sku?.family
        }
        default:
          return ''
      }
    }
    case 'CAPACITY': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.sku?.capacity
        }
        default:
          return ''
      }
    }
    case 'DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.fullyQualifiedDomainName
        }
        default:
          return ''
      }
    }
  }
}
