import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function RdsDBReservedInstanceTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    name,
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    DB_RESERVED_INSTANCE: name,
    INSTANCE_CLASS: extractVariant(
      'INSTANCE_CLASS',
      provider,
      resourceData.variant,
    ),
    PRODUCT_DESCRIPTION: extractVariant(
      'PRODUCT_DESCRIPTION',
      provider,
      resourceData.variant,
    ),
    STATUS: extractVariant('STATUS', provider, resourceData.variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'INSTANCE_CLASS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DBInstanceClass
        }
        default:
          return ''
      }
    }

    case 'PRODUCT_DESCRIPTION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ProductDescription
        }
        default:
          return ''
      }
    }

    case 'STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.State
        }
        default:
          return ''
      }
    }
  }
}
