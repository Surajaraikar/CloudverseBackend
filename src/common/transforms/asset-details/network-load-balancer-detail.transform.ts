import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { NetworkLoadBalancerDetailInterface } from '@common/interfaces/asset-detail.interface'

export default function NetworkLoadBalancerDetailTransform(
  resourceData: PrismaResourceDataDetail,
): NetworkLoadBalancerDetailInterface {
  const {
    cloudId,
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
    LOAD_BALANCER_ID: cloudId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    VPC_ID: extractVariant('VPC_ID', provider, variant),
    DNS_NAME: extractVariant('DNS_NAME', provider, variant),
    ADDRESS_TYPE: extractVariant('ADDRESS_TYPE', provider, variant),
    ADDRESS_IP_VERSION: extractVariant('ADDRESS_IP_VERSION', provider, variant),
    IPV6_ADDRESS_TYPE: extractVariant('IPV6_ADDRESS_TYPE', provider, variant),
    RESOURCE_GROUP_ID: extractVariant('RESOURCE_GROUP_ID', provider, variant),
    LOAD_BALANCER_TYPE: extractVariant('LOAD_BALANCER_TYPE', provider, variant),
    CAPACITY_UNIT_COUNT: extractVariant(
      'CAPACITY_UNIT_COUNT',
      provider,
      variant,
    ),
    BUSSINESS_STATUS: extractVariant('BUSSINESS_STATUS', provider, variant),
    PAY_TYPE: extractVariant('PAY_TYPE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.VpcId
        }
        default:
          return ''
      }
    }
    case 'DNS_NAME': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.DNSName
        }
        default:
          return ''
      }
    }
    case 'ADDRESS_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.AddressType
        }
        default:
          return ''
      }
    }
    case 'ADDRESS_IP_VERSION': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.AddressIpVersion
        }
        default:
          return ''
      }
    }
    case 'IPV6_ADDRESS_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.Ipv6AddressType
        }
        default:
          return ''
      }
    }
    case 'RESOURCE_GROUP_ID': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.ResourceGroupId
        }
        default:
          return ''
      }
    }
    case 'LOAD_BALANCER_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.LoadBalancerType
        }
        default:
          return ''
      }
    }
    case 'CAPACITY_UNIT_COUNT': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.CapacityUnitCount
        }
        default:
          return ''
      }
    }
    case 'BUSSINESS_STATUS': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.LoadBalancerBusinessStatus
        }
        default:
          return ''
      }
    }
    case 'PAY_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.LoadBalancerBillingConfig?.PayType
        }
        default:
          return ''
      }
    }
  }
}
