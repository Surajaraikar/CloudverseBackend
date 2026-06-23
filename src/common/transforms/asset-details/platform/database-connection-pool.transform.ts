import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformDatabaseConnectionPoolDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    name,
    jobInfo: {
      integration: { provider },
    },
    variant,
    regionId,
  } = resourceData
  return {
    NAME: name,
    REGION: regionId,
    SIZE: extractVariant('SIZE', provider, variant),
    DB: extractVariant('DB', provider, variant),
    MODE: extractVariant('MODE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'SIZE': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.size
        }
        default:
          return ''
      }
    }
    case 'DB': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.db
        }
        default:
          return ''
      }
    }
    case 'MODE': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.mode
        }
        default:
          return ''
      }
    }
  }
}
