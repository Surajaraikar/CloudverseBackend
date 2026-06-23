import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformMediapackageOriginEndpointDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    regionId,
    resourceCreatedTime,
    cloudId,
  } = resourceData
  return {
    ID: cloudId,
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    ORIGIN_ENDPOINT_URL: extractVariant(
      'ORIGIN_ENDPOINT_URL',
      provider,
      variant,
    ),
    ORIGIN_ENDPOINT_DESCRIPTION: extractVariant(
      'ORIGIN_ENDPOINT_DESCRIPTION',
      provider,
      variant,
    ),
    ORIGIN_ENDPOINT_CLOUDFRONT_URL: extractVariant(
      'ORIGIN_ENDPOINT_CLOUDFRONT_URL',
      provider,
      variant,
    ),
    CHANNEL_ID: extractVariant('CHANNEL_ID', provider, variant),
    ARN: extractVariant('ARN', provider, variant),
    MANIFEST_NAME: extractVariant('MANIFEST_NAME', provider, variant),
    START_OVER_WINDOW: extractVariant('START_OVER_WINDOW', provider, variant),
    TIME_DELAY: extractVariant('TIME_DELAY', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ORIGIN_ENDPOINT_DESCRIPTION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Description ? variant.Description : 'Not defined'
        }
        default:
          return ''
      }
    }

    case 'ORIGIN_ENDPOINT_URL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Url
        }
        default:
          return ''
      }
    }

    case 'ORIGIN_ENDPOINT_CLOUDFRONT_URL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Authorization?.CdnIdentifierSecret
            ? variant?.Authorization?.CdnIdentifierSecret
            : 'Not defined'
        }
        default:
          return ''
      }
    }

    case 'ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Arn
        }
        default:
          return ''
      }
    }

    case 'CHANNEL_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ChannelId
        }
        default:
          return ''
      }
    }

    case 'MANIFEST_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ManifestName
        }
        default:
          return ''
      }
    }

    case 'START_OVER_WINDOW': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.StartoverWindowSeconds
        }
        default:
          return ''
      }
    }

    case 'TIME_DELAY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.TimeDelaySeconds
        }
        default:
          return ''
      }
    }
  }
}
