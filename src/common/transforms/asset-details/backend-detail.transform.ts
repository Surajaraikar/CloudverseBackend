import { BackEndDetailInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function BackEndDetailTransform(
  resourceData: PrismaResourceDataDetail,
): BackEndDetailInterface {
  const {
    cloudId,
    zoneId,
    regionId,
    updatedAt,
    updatedBy,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData

  return {
    BACKEND_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    NAME: extractVariant('NAME', provider, resourceData.variant),
    PORT: extractVariant('PORT', provider, resourceData.variant),
    PROTOCOL: extractVariant('PROTOCOL', provider, resourceData.variant),
    LOAD_BALANCING_SCHEME: extractVariant(
      'LOAD_BALANCING_SCHEME',
      provider,
      resourceData.variant,
    ),
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: null,
    UPDATED_ON: updatedAt,
    UPDATED_BY: updatedBy,
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'NAME': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.name
        }
        default:
          return ''
      }
    }
    case 'PORT': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.port
        }
        default:
          return ''
      }
    }
    case 'PROTOCOL': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.protocol
        }
        default:
          return ''
      }
    }
    case 'LOAD_BALANCING_SCHEME': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.loadBalancingScheme
        }
        default:
          return ''
      }
    }
  }
}
