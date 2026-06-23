import { BigQueryDatasetDetailInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@prisma/client'

export default function BigQueryDatasetDetailTransform(
  resourceData: PrismaResourceDataDetail,
): BigQueryDatasetDetailInterface {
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
    DATASET_ID: cloudId,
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
  }
}
