import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function AwsDbElastiBeanstalkApplicationDetailTransform(
  snapshot: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
    name,
  } = snapshot
  return {
    VERSION: extractVariant('VERSION', provider, variant),
    REGION: extractVariant('REGION', provider, variant),
    NAME: name,
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'REGION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.regionId
        }
        default:
          return ''
      }
    }
    case 'VERSION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Versions
        }
        default:
          return ''
      }
    }
  }
}
