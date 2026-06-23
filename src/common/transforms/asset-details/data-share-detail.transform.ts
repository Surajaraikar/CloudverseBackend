import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function DataShareDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    IDENTITY_TYPE: extractVariant(
      'IDENTITY_TYPE',
      provider,
      resourceData.variant,
    ),
    TENANT_ID: extractVariant('TENANT_ID', provider, resourceData.variant),
    USER_EMAIL: extractVariant('USER_EMAIL', provider, resourceData.variant),
    TYPE: extractVariant('TYPE', provider, resourceData.variant),
    REGION: regionId,
    UPDATED_ON: extractVariant('UPDATED_ON', provider, resourceData.variant),
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'IDENTITY_TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.identity?.type
        }
        default:
          return ''
      }
    }
    case 'TENANT_ID': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.identity?.tenantId
        }
        default:
          return ''
      }
    }
    case 'USER_EMAIL': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.userEmail
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.type
        }
        default:
          return ''
      }
    }
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.systemData?.lastModifiedAt
        }
        default:
          return ''
      }
    }
  }
}
