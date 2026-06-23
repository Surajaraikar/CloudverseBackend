import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function DnsPublicDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData
  return {
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    PROXY_PATTERN: extractVariant('PROXY_PATTERN', provider, variant),
    ZONE_TYPE: extractVariant('ZONE_TYPE', provider, variant),
    EMAIL: extractVariant('EMAIL', provider, variant),
    DESCRIPTION: extractVariant('DESCRIPTION', provider, variant),
    NUMBER_OF_RECORD_SETS: extractVariant(
      'NUMBER_OF_RECORD_SETS',
      provider,
      variant,
    ),
    MAX_NUMBER_OF_RECORD_SETS: extractVariant(
      'MAX_NUMBER_OF_RECORD_SETS',
      provider,
      variant,
    ),
    MAX_NUMBER_OF_RECORDS_PER_RECORD_SET: extractVariant(
      'MAX_NUMBER_OF_RECORDS_PER_RECORD_SET',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'PROXY_PATTERN': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.proxy_pattern
        }
        default:
          return ''
      }
    }
    case 'ZONE_TYPE': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.zone_type
        }
        case CloudProvider.AZURE: {
          return variant?.zoneType
        }
        default:
          return ''
      }
    }
    case 'EMAIL': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.email
        }
        default:
          return ''
      }
    }
    case 'DESCRIPTION': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.description
        }
        default:
          return ''
      }
    }
    case 'NUMBER_OF_RECORD_SETS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.numberOfRecordSets
        }
        default:
          return ''
      }
    }
    case 'MAX_NUMBER_OF_RECORD_SETS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.maxNumberOfRecordSets
        }
        default:
          return ''
      }
    }
    case 'MAX_NUMBER_OF_RECORDS_PER_RECORD_SET': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.maxNumberOfRecordsPerRecordSet
        }
        default:
          return ''
      }
    }
  }
}
