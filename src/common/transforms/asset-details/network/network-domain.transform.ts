import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function NetworkDomainDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData
  return {
    EXPIRY: extractVariant('EXPIRY', provider, variant),
    AUTO_RENEW: extractVariant('AUTO_RENEW', provider, variant),
    TRANSFER_LOCK: extractVariant('TRANSFER_LOCK', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'EXPIRY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Expiry
        }
        default:
          return ''
      }
    }
    case 'AUTO_RENEW': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AutoRenew ? 'Yes' : 'No'
        }
        default:
          return ''
      }
    }
    case 'TRANSFER_LOCK': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.TransferLock ? 'Yes' : 'No'
        }
        default:
          return ''
      }
    }
  }
}
