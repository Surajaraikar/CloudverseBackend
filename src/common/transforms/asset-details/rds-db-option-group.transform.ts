import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function RdsDBOptionGroupTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    name,
    regionId,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    OPTION_GROUP: name,
    ENGINE: extractVariant('ENGINE', provider, resourceData.variant),
    ENGINE_VERSION: extractVariant(
      'ENGINE_VERSION',
      provider,
      resourceData.variant,
    ),
    VPC_ID: extractVariant('VPC_ID', provider, resourceData.variant),
    REGION: regionId,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ENGINE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.EngineName
        }
        default:
          return ''
      }
    }

    case 'ENGINE_VERSION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.MajorEngineVersion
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
  }
}
