import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function DatabaseCosmosDBDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    regionId,
    resourceCreatedTime,
    createdBy,
    updatedBy,
    variant,
  } = resourceData
  return {
    INSTANCE_ID: extractVariant('INSTANCE_ID', provider, variant),
    DOCUMENT_ENDPOINT: extractVariant('DOCUMENT_ENDPOINT', provider, variant),
    BACKUP_POLICY_TYPE: extractVariant('BACKUP_POLICY_TYPE', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: null,
    UPDATED_ON: createdBy,
    UPDATED_BY: updatedBy,
    ENABLE_FREE_TIER: extractVariant('ENABLE_FREE_TIER', provider, variant),
    NETWORK_ACL_BY_PASS: extractVariant(
      'NETWORK_ACL_BY_PASS',
      provider,
      variant,
    ),
    DATABASE_ACCOUNT_OFFER_TYPE: extractVariant(
      'DATABASE_ACCOUNT_OFFER_TYPE',
      provider,
      variant,
    ),
    TOTAL_THROUGHPUT_LIMIT: extractVariant(
      'TOTAL_THROUGHPUT_LIMIT',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'INSTANCE_ID': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.instanceId
        }
        default:
          return ''
      }
    }
    case 'DOCUMENT_ENDPOINT': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.documentEndpoint
        }
        default:
          return ''
      }
    }
    case 'BACKUP_POLICY_TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.backupPolicy?.type
        }
        default:
          return ''
      }
    }
    case 'ENABLE_FREE_TIER': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.enableFreeTier ? 'Opted In' : 'No'
        }
        default:
          return ''
      }
    }
    case 'NETWORK_ACL_BY_PASS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.networkAclBypass
        }
        default:
          return ''
      }
    }
    case 'DATABASE_ACCOUNT_OFFER_TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.databaseAccountOfferType
        }
        default:
          return ''
      }
    }
    case 'TOTAL_THROUGHPUT_LIMIT': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return `${variant?.capacity?.totalThroughputLimit} RU/s`
        }
        default:
          return ''
      }
    }
  }
}
