import { TccDatabaseMysqlDbInstanceInterface } from '@common/interfaces/tencent/tcc-mysqldb-instance.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function RdsDetailsTransform(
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
    VCPU: extractVariant('VCPU', provider, resourceData.variant),
    MEMORY: extractVariant('MEMORY', provider, resourceData.variant),
    DB_USERNAME: extractVariant('DB_USERNAME', provider, resourceData.variant),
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
        case CloudProvider.HUAWEI: {
          return variant?.port
        }
        case CloudProvider.ALC: {
          return variant?.port
        }
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMysqlDbInstanceInterface)?.Vport
        }
        case CloudProvider.AWS: {
          return variant?.Port
        }
        default:
          return ''
      }
    }
    case 'VCPU': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.cpu
        }
        case CloudProvider.ALC: {
          return variant?.DBInstanceClass
        }
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMysqlDbInstanceInterface)?.Cpu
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
          return (variant as TccDatabaseMysqlDbInstanceInterface).Memory
        }
        default:
          return ''
      }
    }
    case 'DB_USERNAME': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.db_user_name
        }
        case CloudProvider.AWS: {
          return variant?.MasterUsername
        }
        default:
          return ''
      }
    }
    case 'DB_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.DBType
        }
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMysqlDbInstanceInterface)?.EngineType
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
          return variant?.DBVersion
        }
        case CloudProvider.TCC: {
          return (variant as TccDatabaseMysqlDbInstanceInterface)?.EngineVersion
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
