import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function UgoEvaluationProjectDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    EVALUATION_PROJECT_NAME: extractVariant(
      'EVALUATION_PROJECT_NAME',
      provider,
      variant,
    ),
    SOURCE_DB_TYPE: extractVariant('SOURCE_DB_TYPE', provider, variant),
    SOURCE_DB_VERSION: extractVariant('SOURCE_DB_VERSION', provider, variant),
    TARGET_DB_VERSION: extractVariant('TARGET_DB_VERSION', provider, variant),
    OBJECT_COLLECTION_STATUS: extractVariant(
      'OBJECT_COLLECTION_STATUS',
      provider,
      variant,
    ),
    PRE_MIGRATION_STATUS: extractVariant(
      'PRE_MIGRATION_STATUS',
      provider,
      variant,
    ),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    UPDATED_ON: extractVariant('UPDATED_ON', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'EVALUATION_PROJECT_NAME': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.evaluation_project_name
        }
        default:
          return ''
      }
    }
    case 'SOURCE_DB_TYPE': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.source_db_type
        }
        default:
          return ''
      }
    }
    case 'SOURCE_DB_VERSION': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.source_db_version
        }
        default:
          return ''
      }
    }
    case 'TARGET_DB_VERSION': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.target_db_version
        }
        default:
          return ''
      }
    }
    case 'OBJECT_COLLECTION_STATUS': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.project_status_detail?.object_collection_status
        }
        default:
          return ''
      }
    }
    case 'PRE_MIGRATION_STATUS': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.project_status_detail?.pre_migration_status
        }
        default:
          return ''
      }
    }
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.updated_time
        }
        default:
          return ''
      }
    }
  }
}
