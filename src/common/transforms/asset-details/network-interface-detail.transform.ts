import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { NetworkInterfaceDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function CeNetworkInterfaceDetailTransform(
  resourceData: PrismaResourceDataDetail,
): NetworkInterfaceDetailInterface {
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
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    VPC_ID: extractVariant('VPC_ID', provider, variant),
    MAC_ADDRESS: extractVariant('MAC_ADDRESS', provider, variant),
    PUBLIC_IP_ADDRESS: extractVariant('PUBLIC_IP_ADDRESS', provider, variant),
    PRIVATE_IP_ADDRESS: extractVariant('PRIVATE_IP_ADDRESS', provider, variant),
    PRIVATE_DNS_NAME: extractVariant('PRIVATE_DNS_NAME', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VpcId
        }
        case CloudProvider.HUAWEI: {
          return variant?.vpcId
        }
        case CloudProvider.ALC: {
          return variant?.vpcId
        }
        case CloudProvider.TCC: {
          return variant?.VpcId
        }
        default:
          return ''
      }
    }

    case 'MAC_ADDRESS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.MacAddress
        }
        case CloudProvider.AZURE: {
          return variant?.macAddress
        }
        case CloudProvider.ALC: {
          return variant?.macAddress
        }
        case CloudProvider.TCC: {
          return variant?.MacAddress
        }
        default:
          return ''
      }
    }

    case 'PUBLIC_IP_ADDRESS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Association?.PublicIp
        }
        case CloudProvider.ALC: {
          return variant?.associatedPublicIp?.publicIpAddress
        }
        default:
          return ''
      }
    }

    case 'PRIVATE_IP_ADDRESS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PrivateIpAddress
        }
        case CloudProvider.AZURE: {
          return variant?.ipConfigurations[0]?.privateIPAddress
        }
        case CloudProvider.ALC: {
          return variant?.privateIpAddress
        }
        case CloudProvider.TCC: {
          return variant?.PrivateIpAddressSet?.[0]?.PrivateIpAddress
        }
        default:
          return ''
      }
    }

    case 'PRIVATE_DNS_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PrivateDnsName
        }
        case CloudProvider.AZURE: {
          return variant?.dnsSettings?.internalDomainNameSuffix
        }
        default:
          return ''
      }
    }
  }
}
