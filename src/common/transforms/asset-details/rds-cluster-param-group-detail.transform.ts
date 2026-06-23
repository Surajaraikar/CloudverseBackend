import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function RdsClusterParamGroupDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    GROUP_FAMILY: extractVariant(
      'GROUP_FAMILY',
      provider,
      resourceData.variant,
    ),
    PARAM_GROUP: extractVariant('NAME', provider, resourceData.variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'GROUP_FAMILY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DBParameterGroupFamily
        }
        default:
          return ''
      }
    }
    case 'NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DBClusterParameterGroupName
        }
        default:
          return ''
      }
    }
  }
}
