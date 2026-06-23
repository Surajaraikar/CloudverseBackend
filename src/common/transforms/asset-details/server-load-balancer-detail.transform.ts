import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { ServerLoadBalancerDetailInterface } from '@common/interfaces/asset-detail.interface'

export default function CeServerLoadBalancerDetailTransform(
  resourceData: PrismaResourceDataDetail,
): ServerLoadBalancerDetailInterface {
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
    ADDRESS: extractVariant('ADDRESS', provider, variant),
    BANDWIDTH: extractVariant('BANDWIDTH', provider, variant),
    ADDRESS_TYPE: extractVariant('ADDRESS_TYPE', provider, variant),
    NETWORK_TYPE: extractVariant('NETWORK_TYPE', provider, variant),
    SLAVE_ZONE_ID: extractVariant('SLAVE_ZONE_ID', provider, variant),
    MASTER_ZONE_ID: extractVariant('MASTER_ZONE_ID', provider, variant),
    RESOURCE_GROUP_ID: extractVariant('RESOURCE_GROUP_ID', provider, variant),
    ADDRESS_IP_VERSION: extractVariant('ADDRESS_IP_VERSION', provider, variant),
    LOAD_BALANCER_SPEC: extractVariant('LOAD_BALANCER_SPEC', provider, variant),
    PAY_TYPE: extractVariant('PAY_TYPE', provider, variant),
    INTERNET_CHARGE_TYPE_ALIAS: extractVariant(
      'INTERNET_CHARGE_TYPE_ALIAS',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ADDRESS': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.address
        }
        default:
          return ''
      }
    }
    case 'BANDWIDTH': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.bandwidth
        }
        default:
          return ''
      }
    }
    case 'ADDRESS_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.addressType
        }
        default:
          return ''
      }
    }
    case 'NETWORK_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.networkType
        }
        default:
          return ''
      }
    }
    case 'SLAVE_ZONE_ID': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.slaveZoneId
        }
        default:
          return ''
      }
    }
    case 'MASTER_ZONE_ID': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.masterZoneId
        }
        default:
          return ''
      }
    }
    case 'RESOURCE_GROUP_ID': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.resourceGroupId
        }
        default:
          return ''
      }
    }
    case 'ADDRESS_IP_VERSION': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.addressIPVersion
        }
        default:
          return ''
      }
    }
    case 'LOAD_BALANCER_SPEC': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.loadBalancerSpec
        }
        default:
          return ''
      }
    }
    case 'PAY_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.payType
        }
        default:
          return ''
      }
    }
    case 'INTERNET_CHARGE_TYPE_ALIAS': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.internetChargeTypeAlias
        }
        default:
          return ''
      }
    }
  }
}
