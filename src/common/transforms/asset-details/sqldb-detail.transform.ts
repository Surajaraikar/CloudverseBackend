import { CloudProvider } from '@prisma/client'
import { sqladmin_v1beta4 } from 'googleapis'
import { SqlDatabaseDetailInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

import Schema$Database = sqladmin_v1beta4.Schema$Database

export default function SqlDbDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): SqlDatabaseDetailInterface {
  const {
    cloudId,
    name,
    zoneId,
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData

  return {
    DB_ID: cloudId,
    INSTANCE_NAME: name,
    COLLATION: extractVariant('COLLATION', provider, variant),
    CHARSET: extractVariant('CHARSET', provider, variant),
    DB_TYPE: extractVariant('DB_TYPE', provider, variant),
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: resourceData.createdBy,
    UPDATED_ON: resourceData.updatedAt,
    UPDATED_BY: resourceData.updatedBy,
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'DB_TYPE': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as Schema$Database)?.kind
        }
        default:
          return ''
      }
    }
    case 'COLLATION': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as Schema$Database)?.collation
        }
        default:
          return ''
      }
    }
    case 'CHARSET': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as Schema$Database)?.charset
        }
        default:
          return ''
      }
    }
  }
}
