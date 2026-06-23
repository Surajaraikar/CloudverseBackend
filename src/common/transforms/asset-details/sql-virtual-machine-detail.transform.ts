import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function SqlVirtualMachineDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData
  return {
    SQL_IMAGE_SKU: extractVariant('SQL_IMAGE_SKU', provider, variant),
    SQL_MANAGEMENT: extractVariant('SQL_MANAGEMENT', provider, variant),
    LEAST_PRIVILEGE_MODE: extractVariant(
      'LEAST_PRIVILEGE_MODE',
      provider,
      variant,
    ),
    SQL_SERVER_LICENSE_TYPE: extractVariant(
      'SQL_SERVER_LICENSE_TYPE',
      provider,
      variant,
    ),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'SQL_IMAGE_SKU': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.sqlImageSku
        }
        default:
          return ''
      }
    }
    case 'SQL_MANAGEMENT': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.sqlManagement
        }
        default:
          return ''
      }
    }
    case 'LEAST_PRIVILEGE_MODE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.leastPrivilegeMode
        }
        default:
          return ''
      }
    }
    case 'SQL_SERVER_LICENSE_TYPE': {
      switch (provider) {
        case CloudProvider.AZURE: {
          return variant?.properties?.sqlServerLicenseType
        }
        default:
          return ''
      }
    }
  }
}
