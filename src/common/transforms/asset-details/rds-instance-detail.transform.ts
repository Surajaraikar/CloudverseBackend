import { sqladmin_v1beta4 } from 'googleapis'

import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { TccRdsCynosDbInstanceInterface } from '@common/interfaces/tencent/tcc-rds-cynosdb-instance.interface'

import GcpSqlDatabaseInstanceInterface = sqladmin_v1beta4.Schema$DatabaseInstance

export default function RdsInstanceDetailsTransform(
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
    PORT: extractVariant('PORT', provider, resourceData.variant),
    MEMORY: extractVariant('MEMORY', provider, resourceData.variant),
    DB_TYPE: extractVariant('DB_TYPE', provider, resourceData.variant),
    DB_VERSION: extractVariant('DB_VERSION', provider, resourceData.variant),
    INSTANCE_ID: cloudId,
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'PORT': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.port
        }
        case CloudProvider.TCC: {
          return (variant as TccRdsCynosDbInstanceInterface)?.Vport
        }
        case CloudProvider.AWS: {
          return variant?.DbInstancePort
        }
        default:
          return ''
      }
    }
    case 'MEMORY': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.mem
        }
        case CloudProvider.ALC: {
          return variant?.DBInstanceMemory
        }
        case CloudProvider.TCC: {
          return (variant as TccRdsCynosDbInstanceInterface)?.Memory
        }
        default:
          return ''
      }
    }
    case 'DB_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.engine
        }
        case CloudProvider.TCC: {
          return (variant as TccRdsCynosDbInstanceInterface)?.DbType
        }
        case CloudProvider.AWS: {
          return variant?.Engine
        }
        default:
          return ''
      }
    }
    case 'DB_VERSION': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.engineVersion
        }
        case CloudProvider.TCC: {
          return (variant as TccRdsCynosDbInstanceInterface)?.DbVersion
        }
        case CloudProvider.GCP: {
          return (variant as GcpSqlDatabaseInstanceInterface).databaseVersion
        }
        case CloudProvider.AWS: {
          return variant?.EngineVersion
        }
        default:
          return ''
      }
    }
  }
}
