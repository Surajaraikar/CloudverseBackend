import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function RdsDbSubnetGroupDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    VPC_ID: extractVariant('VPC_ID', provider, resourceData.variant),
    REGION: regionId,
    SUBNET_GROUP_STATUS: extractVariant(
      'SUBNET_GROUP_STATUS',
      provider,
      resourceData.variant,
    ),
    SUPPORTED_NETWORK_TYPES: extractVariant(
      'SUPPORTED_NETWORK_TYPES',
      provider,
      resourceData.variant,
    ),
    DB_SUBNET_GROUP_DESCRIPTION: extractVariant(
      'DB_SUBNET_GROUP_DESCRIPTION',
      provider,
      resourceData.variant,
    ),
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
    case 'SUBNET_GROUP_STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SubnetGroupStatus
        }
        default:
          return ''
      }
    }
    case 'SUPPORTED_NETWORK_TYPES': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SupportedNetworkTypes[0]
        }
        default:
          return ''
      }
    }
    case 'DB_SUBNET_GROUP_DESCRIPTION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DBSubnetGroupDescription
        }
        default:
          return ''
      }
    }
  }
}
