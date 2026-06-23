import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function RdsEventSubscriptionDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    jobInfo: {
      integration: { provider },
    },
    resourceCreatedTime,
  } = resourceData
  return {
    SOURCE_TYPE: extractVariant('SOURCE_TYPE', provider, resourceData.variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    ENABLED: extractVariant('ENABLED', provider, resourceData.variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'SOURCE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SourceType
        }
        default:
          return ''
      }
    }
    case 'ENABLED': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Enabled
        }
        default:
          return ''
      }
    }
  }
}
