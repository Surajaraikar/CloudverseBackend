import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function StorageGlacierVaultDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData
  return {
    VAULT_ARN: extractVariant('VAULT_ARN', provider, variant),
    SIZE_IN_BYTES: extractVariant('SIZE_IN_BYTES', provider, variant),
    NUMBER_OF_ARCHIVES: extractVariant('NUMBER_OF_ARCHIVES', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VAULT_ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VaultARN
        }
        default:
          return ''
      }
    }
    case 'SIZE_IN_BYTES': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SizeInBytes
        }
        default:
          return ''
      }
    }
    case 'NUMBER_OF_ARCHIVES': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.NumberOfArchives
        }
        default:
          return ''
      }
    }
  }
}
