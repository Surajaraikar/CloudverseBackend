import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function AwsDbElastiBeanstalkVersionDetailTransform(
  version: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = version
  return {
    REGION: extractVariant('REGION', provider, variant),
    STATUS: extractVariant('STATUS', provider, variant),
    LABEL: extractVariant('LABEL', provider, variant),
    APP_NAME: extractVariant('APP_NAME', provider, variant),
    SOURCE_BUNDLE: extractVariant('SOURCE_BUNDLE', provider, variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Status
        }
        default:
          return ''
      }
    }
    case 'REGION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.regionId
        }
        default:
          return ''
      }
    }
    case 'LABEL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VersionLabel
        }
        default:
          return ''
      }
    }
    case 'APP_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ApplicationName
        }
        default:
          return ''
      }
    }
    case 'SOURCE_BUNDLE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SourceBundle?.S3Bucket
        }
        default:
          return ''
      }
    }
  }
}
