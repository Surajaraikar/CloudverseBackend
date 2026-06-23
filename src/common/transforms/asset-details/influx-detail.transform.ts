import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function InfluxDetailsTransform(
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
  }
}
