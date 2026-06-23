import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function NetworkHostedZoneDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData
  return {
    CALLER_REFERENCE: extractVariant('CALLER_REFERENCE', provider, variant),
    COMMENT: extractVariant('COMMENT', provider, variant),
    TYPE: extractVariant('TYPE', provider, variant),
    RESOURCE_RECORDSET_COUNT: extractVariant(
      'RESOURCE_RECORDSET_COUNT',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'CALLER_REFERENCE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CallerReference
        }
        default:
          return ''
      }
    }
    case 'COMMENT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Config?.Comment
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Config?.PrivateZone ? 'Private' : 'Public'
        }
        default:
          return ''
      }
    }
    case 'RESOURCE_RECORDSET_COUNT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ResourceRecordSetCount
        }
        default:
          return ''
      }
    }
  }
}
