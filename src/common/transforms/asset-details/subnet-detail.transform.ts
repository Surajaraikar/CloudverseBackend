import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { SubnetDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function CeSubnetDetailTransform(
  resourceData: PrismaResourceDataDetail,
): SubnetDetailInterface {
  const {
    cloudId,
    zoneId,
    regionId,
    createdBy,
    createdAt,
    updatedBy,
    updatedAt,
    resourceCreatedTime,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    SUBNET_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    CIDR_BLOCK: extractVariant('CIDR_BLOCK', provider, variant),
    AVAILABLE_IP_ADDRESS_COUNT: extractVariant(
      'AVAILABLE_IP_ADDRESS_COUNT',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'CIDR_BLOCK': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CidrBlock
        }
        case CloudProvider.HUAWEI: {
          return variant?.cidr
        }
        default:
          return ''
      }
    }

    case 'AVAILABLE_IP_ADDRESS_COUNT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AvailableIpAddressCount
        }
        default:
          return ''
      }
    }
  }
}
