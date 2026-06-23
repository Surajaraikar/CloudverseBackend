import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function RedisDetailsTransform(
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
    PORT: extractVariant('PORT', provider, resourceData.variant),
    DB_USERNAME: extractVariant('DB_USERNAME', provider, resourceData.variant),
    MODE: extractVariant('MODE', provider, resourceData.variant),
    ENGINE: extractVariant('ENGINE', provider, resourceData.variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    HOST_NAME: extractVariant('HOST_NAME', provider, resourceData.variant),
    REDIS_VERSION: extractVariant(
      'REDIS_VERSION',
      provider,
      resourceData.variant,
    ),
    MAX_CLIENTS: extractVariant('MAX_CLIENTS', provider, resourceData.variant),
    MAX_MEMORY_RESERVED: extractVariant(
      'MAX_MEMORY_RESERVED',
      provider,
      resourceData.variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'PORT': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.port
        }
        case CloudProvider.AZURE: {
          return variant?.port
        }
        default:
          return ''
      }
    }
    case 'MODE': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.mode
        }
        default:
          return ''
      }
    }
    case 'ENGINE': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.engine
        }
        default:
          return ''
      }
    }
    case 'DB_USERNAME': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.db_user_name
        }
        default:
          return ''
      }
    }
    case 'HOST_NAME': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.hostName
        }
        default:
          return ''
      }
    }
    case 'REDIS_VERSION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.redisVersion
        }
        case CloudProvider.HUAWEI: {
          return variant?.datastore?.version
        }
        default:
          return ''
      }
    }
    case 'MAX_CLIENTS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.redisConfiguration?.maxclients
        }
        default:
          return ''
      }
    }
    case 'MAX_MEMORY_RESERVED': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.redisConfiguration?.maxmemoryReserved
        }
        default:
          return ''
      }
    }
  }
}
