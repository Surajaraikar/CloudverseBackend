import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { ElasticIpDetailInterface } from '@common/interfaces/asset-detail.interface'

export default function CeElasticIpDetailTransform(
  resourceData: PrismaResourceDataDetail,
): ElasticIpDetailInterface {
  const {
    zoneId,
    regionId,
    createdBy,
    updatedBy,
    updatedAt,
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
    INSTANCE_ID: extractVariant('INSTANCE_ID', provider, variant),
    DOMAIN: extractVariant('DOMAIN', provider, variant),
    PUBLIC_IP: extractVariant('PUBLIC_IP', provider, variant),
    PRIVATE_IP: extractVariant('PRIVATE_IP', provider, variant),
    ASSIGNED_STATUS: extractVariant('ASSIGNED_STATUS', provider, variant),
    POOL: extractVariant('POOL', provider, variant),
    BORDER_GROUP: extractVariant('BORDER_GROUP', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'INSTANCE_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.InstanceId
        }
        case CloudProvider.DO: {
          return variant?.droplet?.id || null
        }
        case CloudProvider.ALC: {
          return variant?.instanceId || null
        }
        case CloudProvider.TCC: {
          return variant?.InstanceId || null
        }
        default:
          return ''
      }
    }

    case 'DOMAIN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Domain
        }
        default:
          return ''
      }
    }

    case 'PUBLIC_IP': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PublicIp
        }
        case CloudProvider.DO: {
          return variant?.ip
        }
        case CloudProvider.GCP: {
          return variant?.address
        }
        case CloudProvider.HUAWEI: {
          return variant?.public_ip_address
        }
        case CloudProvider.ALC: {
          return variant?.ipAddress
        }
        case CloudProvider.TCC: {
          return variant?.AddressIp
        }
        default:
          return ''
      }
    }

    case 'PRIVATE_IP': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PrivateIpAddress
        }
        case CloudProvider.TCC: {
          return variant?.PrivateAddressIp
        }
        case CloudProvider.HUAWEI: {
          return variant?.private_ip_address
        }
        default:
          return ''
      }
    }

    case 'ASSIGNED_STATUS': {
      switch (provider) {
        case CloudProvider.GCP: {
          return variant?.status
        }
        case CloudProvider.TCC: {
          return variant?.AddressStatus
        }
        case CloudProvider.ALC: {
          return variant?.status
        }
        case CloudProvider.HUAWEI: {
          return variant?.status
        }
        default:
          return ''
      }
    }

    case 'POOL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.PublicIpv4Pool
        }
        default:
          return ''
      }
    }

    case 'BORDER_GROUP': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.NetworkBorderGroup
        }
        case CloudProvider.TCC: {
          return variant?.NetworkGroup
        }
        case CloudProvider.HUAWEI: {
          return variant?.public_border_group
        }
        default:
          return ''
      }
    }
  }
}
