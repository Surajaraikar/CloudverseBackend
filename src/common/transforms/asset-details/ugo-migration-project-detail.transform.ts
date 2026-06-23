import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function UgoMigrationProjectDetailTransform(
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
    MIGRATION_PROJECT_NAME: extractVariant(
      'MIGRATION_PROJECT_NAME',
      provider,
      variant,
    ),
    EVALUATION_PROJECT_NAME: extractVariant(
      'EVALUATION_PROJECT_NAME',
      provider,
      variant,
    ),
    PERMISSION_CHECK_STATUS: extractVariant(
      'PERMISSION_CHECK_STATUS',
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
    case 'MIGRATION_PROJECT_NAME': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.migration_project_name
        }
        default:
          return ''
      }
    }
    case 'EVALUATION_PROJECT_NAME': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.evaluation_project_name
        }
        default:
          return ''
      }
    }
    case 'PERMISSION_CHECK_STATUS': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.permission_check_status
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
