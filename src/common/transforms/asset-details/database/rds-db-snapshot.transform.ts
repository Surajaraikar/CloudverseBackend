import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function RdsDbSnapshotDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
    zoneId,
  } = resourceData
  return {
    DB_SNAPSHOT_IDENTIFIER: extractVariant(
      'DB_SNAPSHOT_IDENTIFIER',
      provider,
      resourceData.variant,
    ),
    DB_INSTANCE_IDENTIFIER: extractVariant(
      'DB_INSTANCE_IDENTIFIER',
      provider,
      resourceData.variant,
    ),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    VPC_ID: extractVariant('VPC_ID', provider, resourceData.variant),
    MASTER_USERNAME: extractVariant(
      'MASTER_USERNAME',
      provider,
      resourceData.variant,
    ),
    PORT: extractVariant('PORT', provider, resourceData.variant),
    ENGINE: extractVariant('ENGINE', provider, resourceData.variant),
    ENGINE_VERSION: extractVariant(
      'ENGINE_VERSION',
      provider,
      resourceData.variant,
    ),
    SNAPSHOT_TYPE: extractVariant(
      'SNAPSHOT_TYPE',
      provider,
      resourceData.variant,
    ),
    STORAGE_TYPE: extractVariant(
      'STORAGE_TYPE',
      provider,
      resourceData.variant,
    ),
    OPTION_GROUP_NAME: extractVariant(
      'OPTION_GROUP_NAME',
      provider,
      resourceData.variant,
    ),
    AVAILABILITY_ZONE: zoneId,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'DB_SNAPSHOT_IDENTIFIER': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DBSnapshotIdentifier
        }
        default:
          return ''
      }
    }
    case 'DB_INSTANCE_IDENTIFIER': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DBInstanceIdentifier
        }
        default:
          return ''
      }
    }
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VpcId
        }
        default:
          return ''
      }
    }
    case 'MASTER_USERNAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.MasterUsername
        }
        default:
          return ''
      }
    }
    case 'PORT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Port
        }
        default:
          return ''
      }
    }
    case 'ENGINE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Engine
        }
        default:
          return ''
      }
    }
    case 'ENGINE_VERSION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.EngineVersion
        }
        default:
          return ''
      }
    }
    case 'SNAPSHOT_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SnapshotType
        }
        default:
          return ''
      }
    }
    case 'STORAGE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.StorageType
        }
        default:
          return ''
      }
    }
    case 'OPTION_GROUP_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.OptionGroupName
        }
        default:
          return ''
      }
    }
  }
}
