import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformMediapackagePackagingConfigurationDetailTransform(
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
    PACKAGING_GROUP_ID: extractVariant('PACKAGING_GROUP_ID', provider, variant),
    ARN: extractVariant('ARN', provider, variant),
    MANIFEST_NAME: extractVariant('MANIFEST_NAME', provider, variant),
    SEGMENT_DURATION: extractVariant('SEGMENT_DURATION', provider, variant),
    USE_AUDIO_RENDITION_GROUP: extractVariant(
      'USE_AUDIO_RENDITION_GROUP',
      provider,
      variant,
    ),
    INCLUDE_DVB_SUBTITLE: extractVariant(
      'INCLUDE_DVB_SUBTITLE',
      provider,
      variant,
    ),
    INCLUDE_IFRAME_ONLY_STREAM: extractVariant(
      'INCLUDE_IFRAME_ONLY_STREAM',
      provider,
      variant,
    ),
    REPEAT_EXT_X_KEY: extractVariant('REPEAT_EXT_X_KEY', provider, variant),
    PROGRAM_DATE_TIME_INTERVAL: extractVariant(
      'PROGRAM_DATE_TIME_INTERVAL',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'PACKAGING_GROUP_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PackagingGroupId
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

    case 'MANIFEST_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HlsPackage?.HlsManifests?.[0]?.ManifestName
        }
        default:
          return ''
      }
    }

    case 'SEGMENT_DURATION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HlsPackage?.SegmentDurationSeconds
        }
        default:
          return ''
      }
    }

    case 'USE_AUDIO_RENDITION_GROUP': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HlsPackage?.UseAudioRenditionGroup
        }
        default:
          return ''
      }
    }

    case 'INCLUDE_DVB_SUBTITLE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HlsPackage?.IncludeDvbSubtitles
        }
        default:
          return ''
      }
    }

    case 'INCLUDE_IFRAME_ONLY_STREAM': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HlsPackage?.HlsManifests?.[0]?.IncludeIframeOnlyStream
        }
        default:
          return ''
      }
    }

    case 'REPEAT_EXT_X_KEY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HlsPackage?.HlsManifests?.[0]?.RepeatExtXKey
        }
        default:
          return ''
      }
    }

    case 'PROGRAM_DATE_TIME_INTERVAL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HlsPackage?.HlsManifests?.[0]
            ?.ProgramDateTimeIntervalSeconds
        }
        default:
          return ''
      }
    }
  }
}
