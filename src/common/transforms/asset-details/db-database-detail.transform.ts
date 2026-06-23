import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function DatabasePlatformDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    name,
    regionId,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    DATABASE_NAME: name,
    DATABASE_ID: extractVariant('DATABASE_ID', provider, resourceData.variant),
    REGION: regionId,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'DATABASE_ID': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.database_id
        }
        default:
          return ''
      }
    }
  }
}
