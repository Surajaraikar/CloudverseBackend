import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformKmsAliasDetailTransform(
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
    ARN: extractVariant('ALIAS_ARN', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    NAME: extractVariant('ALIAS_NAME', provider, variant),
    TARGET_KEY_ID: extractVariant('TARGET_KEY_ID', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ALIAS_ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AliasArn
        }
        default:
          return ''
      }
    }
    case 'ALIAS_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AliasName
        }
        default:
          return ''
      }
    }
    case 'TARGET_KEY_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.TargetKeyId
        }
        default:
          return ''
      }
    }
  }
}
