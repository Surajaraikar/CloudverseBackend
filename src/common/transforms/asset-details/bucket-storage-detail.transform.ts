import { storage_v1 } from 'googleapis'
import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { BucketStorageDetailInterface } from '@common/interfaces/asset-detail.interface'

import GcpBucketInterface = storage_v1.Schema$Bucket

export default function BucketStorageDetailTransform(
  resourceData: PrismaResourceDataDetail,
): BucketStorageDetailInterface {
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
    variant,
  } = resourceData

  return {
    STORAGE_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    LOCATION_TYPE: extractVariant('LOCATION_TYPE', provider, variant),
    STORAGE_CLASS: extractVariant('STORAGE_CLASS', provider, variant),
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: null,
    UPDATED_ON: updatedAt,
    UPDATED_BY: updatedBy,
  }
}

type TVariantField = 'LOCATION_TYPE' | 'STORAGE_CLASS'

const extractVariant = (
  field: TVariantField,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'LOCATION_TYPE': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as GcpBucketInterface)?.locationType
        }
        default:
          return ''
      }
    }
    case 'STORAGE_CLASS': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as GcpBucketInterface)?.storageClass
        }
        default:
          return ''
      }
    }
  }
}
