import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { TccObjectStorageInterface } from '@common/interfaces/tencent/tcc-object-storage.interface'

export default function StorageObjectDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    cloudId,
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    BUCKET_ID: cloudId,
    TYPE: extractVariant('TYPE', provider, resourceData.variant),
    NAME: extractVariant('NAME', provider, resourceData.variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'NAME': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.name
        }
        case CloudProvider.TCC: {
          return (variant as TccObjectStorageInterface)?.Name
        }
        case CloudProvider.GCP: {
          return variant?.name
        }
        case CloudProvider.AZURE: {
          return variant?.name
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.StorageClass
        }
        case CloudProvider.GCP: {
          return variant?.storageClass
        }
        case CloudProvider.AZURE: {
          return variant?.kind
        }

        default:
          return ''
      }
    }
  }
}
