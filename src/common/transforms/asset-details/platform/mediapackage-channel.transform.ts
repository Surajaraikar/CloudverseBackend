import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformMediapackageChannelDetailTransform(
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
    DESCRIPTION: extractVariant('DESCRIPTION', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'DESCRIPTION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Description
        }
        default:
          return ''
      }
    }
  }
}
