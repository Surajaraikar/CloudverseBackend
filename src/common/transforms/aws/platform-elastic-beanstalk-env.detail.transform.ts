import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function AwsDbElastiBeanstalkEnvDetailTransform(
  version: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = version
  return {
    STATUS: extractVariant('STATUS', provider, variant),
    CNAME: extractVariant('CNAME', provider, variant),
    HEALTH: extractVariant('HEALTH', provider, variant),
    REGION: extractVariant('REGION', provider, variant),
    LABEL: extractVariant('LABEL', provider, variant),
    NAME: extractVariant('NAME', provider, variant),
    APP_NAME: extractVariant('APP_NAME', provider, variant),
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
    case 'CNAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CNAME
        }
        default:
          return ''
      }
    }
    case 'HEALTH': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Health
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
  }
}
