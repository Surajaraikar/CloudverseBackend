import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function CassandraDetailsTransform(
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
    VERSION: extractVariant('VERSION', provider, resourceData.variant),
    REPAIR_ENABLED: extractVariant(
      'REPAIR_ENABLED',
      provider,
      resourceData.variant,
    ),
    AUTHENICATION_METHOD: extractVariant(
      'AUTHENICATION_METHOD',
      provider,
      resourceData.variant,
    ),
    PORT: extractVariant('PORT', provider, resourceData.variant),
    DB_USERNAME: extractVariant('DB_USERNAME', provider, resourceData.variant),
    MODE: extractVariant('MODE', provider, resourceData.variant),
    ENGINE: extractVariant('ENGINE', provider, resourceData.variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    UPDATED_ON: extractVariant('UPDATED_ON', provider, resourceData.variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'PORT': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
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
    case 'AUTHENICATION_METHOD': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.authenticationMethod
        }
        default:
          return ''
      }
    }
    case 'REPAIR_ENABLED': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.repairEnabled
        }
        default:
          return ''
      }
    }
    case 'VERSION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.cassandraVersion
        }
        default:
          return ''
      }
    }
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.systemData?.lastModifiedAt
        }
        default:
          return ''
      }
    }
  }
}
