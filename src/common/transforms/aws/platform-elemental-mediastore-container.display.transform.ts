import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsPlatformElementalMediaStoreContainerInterface } from '@modules/cloud-resources/platform/elemental-mediastore-container/aws/aws.elemental-mediastore-container.service'

export default function AwsPlatformElementalMediaStoreContainerDisplayTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
    cloudId,
    regionId,
  } = resourceData

  return {
    ID: cloudId,
    REGION: regionId,
    ENDPOINT: extractVariant('ENDPOINT', provider, variant),
    ACCESS_LOGGING_ENABLED: extractVariant(
      'ACCESS_LOGGING_ENABLED',
      provider,
      variant,
    ),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'ENDPOINT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaStoreContainerInterface)
            ?.Endpoint
        }
        default:
          return ''
      }
    }
    case 'ACCESS_LOGGING_ENABLED': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaStoreContainerInterface)
            ?.AccessLoggingEnabled
            ? 'Yes'
            : 'No'
        }
        default:
          return ''
      }
    }
  }
}
