import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformKmsKeyDetailTransform(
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
    DESCRIPTION: extractVariant('DESCRIPTION', provider, variant),
    KEY_ID: extractVariant('KEY_ID', provider, variant),
    KEY_MANAGER: extractVariant('KEY_MANAGER', provider, variant),
    KEY_SPEC: extractVariant('KEY_SPEC', provider, variant),
    KEY_STATE: extractVariant('KEY_STATE', provider, variant),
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
    case 'KEY_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.KeyId
        }
        default:
          return ''
      }
    }
    case 'DESCRIPTION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Description
        }
        default:
          return ''
      }
    }
    case 'KEY_MANAGER': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.KeyManager
        }
        default:
          return ''
      }
    }
    case 'KEY_SPEC': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.KeySpec
        }
        default:
          return ''
      }
    }
    case 'KEY_STATE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.KeyState
        }
        default:
          return ''
      }
    }
  }
}
