import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { SpotInstanceDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function CeSpotInstanceDetailTransform(
  resourceData: PrismaResourceDataDetail,
): SpotInstanceDetailInterface {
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
    INSTANCE_TYPE: extractVariant('INSTANCE_TYPE', provider, variant),
    SPOT_PRICE: extractVariant('SPOT_PRICE', provider, variant),
    TYPE: extractVariant('TYPE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'INSTANCE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.LaunchSpecification?.InstanceType
        }
        case CloudProvider.TCC: {
          return variant?.InstanceType
        }
        default:
          return ''
      }
    }

    case 'SPOT_PRICE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SpotPrice
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Type
        }
        default:
          return ''
      }
    }
  }
}
