import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { NetworkDetailInterface } from '@common/interfaces/asset-detail.interface'

// Network(VPC) detail page
export default function CeNetworkDetailTransform(
  resourceData: PrismaResourceDataDetail,
): NetworkDetailInterface {
  const {
    cloudId,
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
    VPC_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    CIDR_BLOCK: extractVariant('CIDR_BLOCK', provider, variant),
    IS_DEFAULT: extractVariant('IS_DEFAULT', provider, variant) ? 'Yes' : 'No',
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'CIDR_BLOCK': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CidrBlock
        }
        case CloudProvider.DO: {
          return variant?.ip_range
        }
        case CloudProvider.GCP: {
          return variant?.IPv4Range
        }
        case CloudProvider.AZURE: {
          return variant?.addressSpace?.addressPrefixes[0]
        }
        case CloudProvider.HUAWEI: {
          return variant?.cidr
        }
        case CloudProvider.ALC: {
          return variant?.cidrBlock
        }
        case CloudProvider.TCC: {
          return variant?.CidrBlock
        }
        default:
          return ''
      }
    }
    case 'IS_DEFAULT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.IsDefault
        }
        case CloudProvider.DO: {
          return variant?.default
        }
        case CloudProvider.HUAWEI: {
          return variant?.name === 'vpc-default'
        }
        case CloudProvider.ALC: {
          return variant?.isDefault
        }
        case CloudProvider.TCC: {
          return variant?.IsDefault
        }
        default:
          return ''
      }
    }
  }
}
