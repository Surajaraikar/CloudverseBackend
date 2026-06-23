import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function AwsDbElastiCacheDisplayTransform(
  cacheCluster: PrismaResourceDataDetail,
): any {
  const {
    cloudId,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = cacheCluster

  return {
    NAME: cloudId,
    ENGINE: extractVariant('NAME', provider, variant),
    ARN: extractVariant('ARN', provider, variant),
    TYPE: extractVariant('TYPE', provider, variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'ENGINE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Engine
        }
        default:
          return ''
      }
    }
    case 'ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ARN
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CacheNodeType
        }
        default:
          return ''
      }
    }
  }
}
