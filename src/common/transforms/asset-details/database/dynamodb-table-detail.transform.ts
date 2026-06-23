import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function DynamoDBTableDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    regionId,
    resourceCreatedTime,
    createdBy,
    updatedBy,
    variant,
  } = resourceData
  return {
    PARTITION_KEY: extractVariant('PARTITION_KEY', provider, variant),
    SORT_KEY: extractVariant('SORT_KEY', provider, variant),
    TABLE_CLASS: extractVariant('TABLE_CLASS', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: null,
    UPDATED_ON: createdBy,
    UPDATED_BY: updatedBy,
    ITEM_COUNT: extractVariant('ITEM_COUNT', provider, variant),
    TABLE_SIZE_BYTES: extractVariant('TABLE_SIZE_BYTES', provider, variant),
    BILLING_MODE: extractVariant('BILLING_MODE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'PARTITION_KEY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.KeySchema[0]?.AttributeName
        }
        default:
          return ''
      }
    }
    case 'SORT_KEY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.KeySchema[1]?.AttributeName
        }
        default:
          return ''
      }
    }
    case 'TABLE_CLASS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.TableClassSummary?.TableClass
        }
        default:
          return ''
      }
    }
    case 'ITEM_COUNT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ItemCount
        }
        default:
          return ''
      }
    }
    case 'TABLE_SIZE_BYTES': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.TableSizeBytes
        }
        default:
          return ''
      }
    }
    case 'BILLING_MODE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.BillingModeSummary?.BillingMode
        }
        default:
          return ''
      }
    }
  }
}
