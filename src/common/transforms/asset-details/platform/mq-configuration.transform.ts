import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformMQConfigurationDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    regionId,
    resourceCreatedTime,
  } = resourceData
  return {
    ARN: extractVariant('ARN', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    ENGINE_TYPE: extractVariant('ENGINE_TYPE', provider, variant),
    ENGINE_VERSION: extractVariant('ENGINE_VERSION', provider, variant),
    AUTHENTICATION_STRATEGY: extractVariant(
      'AUTHENTICATION_STRATEGY',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Arn
        }
        default:
          return ''
      }
    }
    case 'ENGINE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.EngineType
        }
        default:
          return ''
      }
    }
    case 'ENGINE_VERSION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.EngineVersion
        }
        default:
          return ''
      }
    }
    case 'AUTHENTICATION_STRATEGY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AuthenticationStrategy
        }
        default:
          return ''
      }
    }
  }
}
