import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformMediapackageAssetDetailTransform(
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
    RESOURCE_ID: extractVariant('RESOURCE_ID', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'RESOURCE_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ResourceId
        }
        default:
          return ''
      }
    }
  }
}
