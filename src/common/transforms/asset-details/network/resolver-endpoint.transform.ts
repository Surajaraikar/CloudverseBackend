import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function NetworkResolverEndpointDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    cloudId,
    resourceCreatedTime,
  } = resourceData
  return {
    ID: cloudId,
    STATUS: extractVariant('STATUS', provider, variant),
    HOST_VPC_ID: extractVariant('HOST_VPC_ID', provider, variant),
    DIRECTION: extractVariant('DIRECTION', provider, variant),
    CREATED_ON: resourceCreatedTime,
    IP_ADDRESS_COUNT: extractVariant('IP_ADDRESS_COUNT', provider, variant),
    SECURITY_GROUP: extractVariant('SECURITY_GROUP', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Status
        }
        default:
          return ''
      }
    }
    case 'HOST_VPC_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HostVPCId
        }
        default:
          return ''
      }
    }
    case 'DIRECTION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Direction
        }
        default:
          return ''
      }
    }
    case 'IP_ADDRESS_COUNT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.IpAddressCount
        }
        default:
          return ''
      }
    }
    case 'SECURITY_GROUP': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.SecurityGroupIds?.[0]
        }
        default:
          return ''
      }
    }
  }
}
