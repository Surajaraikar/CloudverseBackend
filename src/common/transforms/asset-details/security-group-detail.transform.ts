import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { SecurityGroupDetailInterface } from '@common/interfaces/asset-detail.interface'

export default function CeSecurityGroupDetailTransform(
  resourceData: PrismaResourceDataDetail,
): SecurityGroupDetailInterface {
  const {
    zoneId,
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
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    VPC_ID: extractVariant('VPC_ID', provider, variant),
    GROUP_NAME: extractVariant('GROUP_NAME', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VpcId
        }
        case CloudProvider.ALC: {
          return variant?.vpcId
        }
        default:
          return ''
      }
    }

    case 'GROUP_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.GroupName
        }
        case CloudProvider.HUAWEI: {
          return variant?.name
        }
        case CloudProvider.ALC: {
          return variant?.securityGroupName
        }
        case CloudProvider.TCC: {
          return variant?.SecurityGroupName
        }
        default:
          return ''
      }
    }
  }
}
