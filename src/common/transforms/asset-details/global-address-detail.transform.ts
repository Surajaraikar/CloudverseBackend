import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { GlobalIPAddressInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function GlobalAddressDetailTransform(
  resourceData: PrismaResourceDataDetail,
): GlobalIPAddressInterface {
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
    INSTANCE_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    KIND: extractVariant('KIND', provider, variant),
    IP_ADDRESS: extractVariant('IP_ADDRESS', provider, variant),
    ADDRESS_TYPE: extractVariant('ADDRESS_TYPE', provider, variant),
    SELF_LINK: extractVariant('SELF_LINK', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'KIND': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.sourceType
        }
        default:
          return ''
      }
    }

    case 'IP_ADDRESS': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.address
        }
        default:
          return ''
      }
    }

    case 'ADDRESS_TYPE': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.addressType
        }
        default:
          return ''
      }
    }

    case 'SELF_LINK': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.selfLink
        }
        default:
          return ''
      }
    }
  }
}
