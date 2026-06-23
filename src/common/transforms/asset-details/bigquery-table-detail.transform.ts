import { BigQueryTableDetailInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function BigQueryTableDetailTransform(
  resourceData: PrismaResourceDataDetail,
): BigQueryTableDetailInterface {
  const {
    cloudId,
    zoneId,
    regionId,
    updatedAt,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData

  return {
    TABLE_ID: cloudId,
    NUM_ROWS: extractVariant('NUM_ROWS', provider, resourceData.variant),
    TABLE_SIZE: extractVariant('TABLE_SIZE', provider, resourceData.variant),
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: null,
    UPDATED_ON: updatedAt,
    UPDATED_BY: extractVariant('UPDATED_ON', provider, resourceData.variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.lastModifiedTime
            ? new Date(variant?.lastModifiedTime)
            : ''
        }
        default:
          return ''
      }
    }
    case 'NUM_ROWS': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.numRows
        }
        default:
          return ''
      }
    }
    case 'TABLE_SIZE': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.numBytes ? `${variant?.numBytes} bytes` : ''
        }
        default:
          return ''
      }
    }
  }
}
