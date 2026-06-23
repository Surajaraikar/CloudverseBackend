import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsPlatformElementalMediaTailorPlaybackConfigurationInterface } from '@modules/cloud-resources/platform/elemental-mediatailor-playback-configuration/aws/aws.elemental-mediatailor-playback-configuration.service'

export default function AwsPlatformElementalMediaTailorPlaybackConfigurationDisplayTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
    cloudId,
  } = resourceData

  return {
    ID: cloudId,
    AD_DECISION_SERVER_URL: extractVariant(
      'AD_DECISION_SERVER_URL',
      provider,
      variant,
    ),
    PLAYBACK_ENDPOINT_PREFIX: extractVariant(
      'PLAYBACK_ENDPOINT_PREFIX',
      provider,
      variant,
    ),
    SESSION_INIT_ENDPOINT_PREFIX: extractVariant(
      'SESSION_INIT_ENDPOINT_PREFIX',
      provider,
      variant,
    ),
    HLS_MANIFEST_ENDPOINT_PREFIX: extractVariant(
      'HLS_MANIFEST_ENDPOINT_PREFIX',
      provider,
      variant,
    ),
    DASH_MANIFEST_ENDPOINT_PREFIX: extractVariant(
      'DASH_MANIFEST_ENDPOINT_PREFIX',
      provider,
      variant,
    ),
    SLATE_AD_URL: extractVariant('SLATE_AD_URL', provider, variant),
    VIDEO_CONTENT_SOURCE_URL: extractVariant(
      'VIDEO_CONTENT_SOURCE_URL',
      provider,
      variant,
    ),
    PERSONALIZATION_THRESHOLD_SECONDS: extractVariant(
      'PERSONALIZATION_THRESHOLD_SECONDS',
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
    case 'AD_DECISION_SERVER_URL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.AdDecisionServerUrl
        }
        default:
          return ''
      }
    }
    case 'PLAYBACK_ENDPOINT_PREFIX': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.PlaybackEndpointPrefix
        }
        default:
          return ''
      }
    }
    case 'SESSION_INIT_ENDPOINT_PREFIX': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.SessionInitializationEndpointPrefix
        }
        default:
          return ''
      }
    }
    case 'HLS_MANIFEST_ENDPOINT_PREFIX': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.HlsConfiguration?.ManifestEndpointPrefix
        }
        default:
          return ''
      }
    }
    case 'DASH_MANIFEST_ENDPOINT_PREFIX': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.DashConfiguration?.ManifestEndpointPrefix
        }
        default:
          return ''
      }
    }
    case 'SLATE_AD_URL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.SlateAdUrl
        }
        default:
          return ''
      }
    }
    case 'VIDEO_CONTENT_SOURCE_URL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.VideoContentSourceUrl
        }
        default:
          return ''
      }
    }
    case 'PERSONALIZATION_THRESHOLD_SECONDS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
          )?.PersonalizationThresholdSeconds
        }
        default:
          return ''
      }
    }
  }
}
