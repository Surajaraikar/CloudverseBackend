import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function AwsDbElastiBeanstalkConfigTemplateDetailTransform(
  version: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = version
  return {
    ENV_NAME: extractVariant('ENV_NAME', provider, variant),
    APP_NAME: extractVariant('APP_NAME', provider, variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'ENV_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.EnvironmentName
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
