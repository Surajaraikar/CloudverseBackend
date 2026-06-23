import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PubSubInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function PubSubDetailTransform(
  resourceData: PrismaResourceDataDetail,
): PubSubInterface {
  const {
    cloudId,
    zoneId,
    regionId,
    createdBy,
    updatedBy,
    resourceCreatedTime,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    NAME: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    MESSAGE_DURATION: extractVariant('MESSAGE_DURATION', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'MESSAGE_DURATION': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.messageRetentionDuration
        }
        default:
          return ''
      }
    }
  }
}
