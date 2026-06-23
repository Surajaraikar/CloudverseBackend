import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function WebApplicationFirewallDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    FULL_DETECTION: extractVariant(
      'FULL_DETECTION',
      provider,
      resourceData.variant,
    ),
    MODE: extractVariant('MODE', provider, resourceData.variant),
    TYPE: extractVariant('TYPE', provider, resourceData.variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'FULL_DETECTION': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.full_detection
        }
        default:
          return ''
      }
    }

    case 'MODE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.policySettings?.mode
        }
        default:
          return ''
      }
    }

    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.sku?.name
        }
        default:
          return ''
      }
    }
  }
}
