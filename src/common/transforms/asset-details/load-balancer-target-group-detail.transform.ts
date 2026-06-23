import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { LBTargetGroupDetailInterface } from '@common/interfaces/asset-detail.interface'

export default function CeLBTargetGroupDetailTransform(
  resourceData: PrismaResourceDataDetail,
): LBTargetGroupDetailInterface {
  const {
    cloudId,
    name,
    regionId,
    createdBy,
    updatedBy,
    resourceCreatedTime,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    TARGET_ID: cloudId,
    NAME: name,
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null,
    UPDATED_BY: updatedBy,
    VPC_ID: extractVariant('VPC_ID', provider, variant),
    TARGET_TYPE: extractVariant('TARGET_TYPE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VpcId
        }
        default:
          return ''
      }
    }
    case 'TARGET_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.TargetType
        }
        default:
          return ''
      }
    }
  }
}
