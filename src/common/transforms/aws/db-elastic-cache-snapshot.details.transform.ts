import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function AwsDbElastiCacheDetailTransform(
  snapshot: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
    name,
  } = snapshot
  return {
    ARN: extractVariant('ARN', provider, variant),
    TYPE: extractVariant('TYPE', provider, variant),
    NAME: name,
    DATATIERING: extractVariant('DATATIERING', provider, variant),
    VPC_ID: extractVariant('VPC_ID', provider, variant),
    NOOFNODE: extractVariant('NOOFNODE', provider, variant),
    ENGINE: extractVariant('ENGINE', provider, variant),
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
    case 'NOOFNODE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.NumCacheNodes
        }
        default:
          return ''
      }
    }
    case 'DATATIERING': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DataTiering
        }
        default:
          return ''
      }
    }
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VpcId
        }
        default:
          return ''
      }
    }
  }
}
