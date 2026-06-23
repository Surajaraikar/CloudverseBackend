import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function NetworkResolverRuleDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    cloudId,
  } = resourceData
  return {
    ID: cloudId,
    OWNER_ID: extractVariant('OWNER_ID', provider, variant),
    RULE_TYPE: extractVariant('RULE_TYPE', provider, variant),
    DOMAIN_NAME: extractVariant('DOMAIN_NAME', provider, variant),
    SHARE_STATUS: extractVariant('SHARE_STATUS', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'OWNER_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.OwnerId
        }
        default:
          return ''
      }
    }
    case 'RULE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.RuleType
        }
        default:
          return ''
      }
    }
    case 'DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DomainName
        }
        default:
          return ''
      }
    }
    case 'SHARE_STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ShareStatus === 'NOT_SHARED' ? 'Not shared' : 'Shared'
        }
        default:
          return ''
      }
    }
  }
}
