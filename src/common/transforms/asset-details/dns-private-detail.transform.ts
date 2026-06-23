import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function DnsPrivateDetailTransform(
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

    // AZURE
    PROVISIONING_STATE: extractVariant('PROVISIONING_STATE', provider, variant),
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
    NUMBER_OF_VIRTUAL_NETWORK_LINKS: extractVariant(
      'NUMBER_OF_VIRTUAL_NETWORK_LINKS',
      provider,
      variant,
    ),
    MAX_NUMBER_OF_VIRTUAL_NETWORK_LINKS: extractVariant(
      'MAX_NUMBER_OF_VIRTUAL_NETWORK_LINKS',
      provider,
      variant,
    ),
    NUMBER_OF_VIRTUAL_NETWORK_LINKS_WITH_REGISTRATION: extractVariant(
      'NUMBER_OF_VIRTUAL_NETWORK_LINKS_WITH_REGISTRATION',
      provider,
      variant,
    ),
    MAX_NUMBER_OF_VIRTUAL_NETWORK_LINKS_WITH_REGISTRATION: extractVariant(
      'MAX_NUMBER_OF_VIRTUAL_NETWORK_LINKS_WITH_REGISTRATION',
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

    // AZURE
    case 'NUMBER_OF_RECORD_SETS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.numberOfRecordSets
        }
        default:
          return ''
      }
    }
    case 'MAX_NUMBER_OF_RECORD_SETS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.maxNumberOfRecordSets
        }
        default:
          return ''
      }
    }
    case 'NUMBER_OF_VIRTUAL_NETWORK_LINKS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.numberOfVirtualNetworkLinks
        }
        default:
          return ''
      }
    }
    case 'MAX_NUMBER_OF_VIRTUAL_NETWORK_LINKS': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.maxNumberOfVirtualNetworkLinks
        }
        default:
          return ''
      }
    }
    case 'NUMBER_OF_VIRTUAL_NETWORK_LINKS_WITH_REGISTRATION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties
            ?.numberOfVirtualNetworkLinksWithRegistration
        }
        default:
          return ''
      }
    }
    case 'MAX_NUMBER_OF_VIRTUAL_NETWORK_LINKS_WITH_REGISTRATION': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties
            ?.maxNumberOfVirtualNetworkLinksWithRegistration
        }
        default:
          return ''
      }
    }
  }
}
