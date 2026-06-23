import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformDatabaseClusterDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    regionId,
    resourceCreatedTime,
  } = resourceData
  return {
    SIZE: extractVariant('SIZE', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    ENGINE: extractVariant('ENGINE', provider, variant),
    VERSION: extractVariant('VERSION', provider, variant),
    NUM_NODES: extractVariant('NUM_NODES', provider, variant),
    READ_ONLY: extractVariant('READ_ONLY', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'SIZE': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.size
        }
        default:
          return ''
      }
    }
    case 'ENGINE': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.engine
        }
        default:
          return ''
      }
    }
    case 'VERSION': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.version
        }
        default:
          return ''
      }
    }
    case 'NUM_NODES': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.num_nodes
        }
        default:
          return ''
      }
    }
    case 'READ_ONLY': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.read_only
        }
        default:
          return ''
      }
    }
  }
}
