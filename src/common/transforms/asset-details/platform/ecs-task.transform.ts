import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformEcsTaskDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    regionId,
    resourceCreatedTime,
  } = resourceData
  return {
    ARN: extractVariant('ARN', provider, variant),
    GROUP: extractVariant('GROUP', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.taskArn
        }
        default:
          return ''
      }
    }
    case 'GROUP': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.group
        }
        default:
          return ''
      }
    }
  }
}
