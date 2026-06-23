import { CloudProvider } from '@prisma/client'
import { sqladmin_v1beta4 } from 'googleapis'

import { SqlUserDetailInterface } from '@common/interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import GcpSqlUserInterface = sqladmin_v1beta4.Schema$User

export default function SqlUserDetailTransform(
  resourceData: PrismaResourceDataDetail,
): SqlUserDetailInterface {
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
    USER_ID: cloudId,
    DB_USER: extractVariant('DB_USER', provider, variant),
    DB_USER_TYPE: extractVariant('DB_USER_TYPE', provider, variant),
    DB_PASSWORD: extractVariant('DB_PASSWORD', provider, variant),
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: null,
    UPDATED_ON: updatedAt,
    UPDATED_BY: updatedBy,
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'DB_USER_TYPE': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as GcpSqlUserInterface)?.type
        }
        default:
          return ''
      }
    }
    case 'DB_USER': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as GcpSqlUserInterface)?.name
        }
        default:
          return ''
      }
    }
    case 'DB_PASSWORD': {
      switch (provider) {
        case CloudProvider.GCP: {
          return (variant as GcpSqlUserInterface)?.password
        }
        default:
          return ''
      }
    }
  }
}
