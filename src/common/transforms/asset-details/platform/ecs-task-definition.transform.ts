import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformEcsTaskDefinitionDetailTransform(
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
    NAME: extractVariant('NAME', provider, variant),
    STATUS: extractVariant('STATUS', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.taskDefinitionArn
        }
        default:
          return ''
      }
    }
    case 'NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return `${variant?.family}:${variant?.revision}`
        }
        default:
          return ''
      }
    }
    case 'STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.status
        }
        default:
          return ''
      }
    }
  }
}
