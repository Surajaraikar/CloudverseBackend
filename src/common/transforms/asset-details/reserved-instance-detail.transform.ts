import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ReservedInstanceDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function CeReservedInstanceDetailTransform(
  resourceData: PrismaResourceDataDetail,
): ReservedInstanceDetailInterface {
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
    INSTANCE_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    INSTANCE_TYPE: extractVariant('INSTANCE_TYPE', provider, variant),
    SCOPE: extractVariant('SCOPE', provider, variant),
    STATE: extractVariant('STATE', provider, variant),
    START: extractVariant('START', provider, variant),
    END: extractVariant('END', provider, variant),
    DURATION: extractVariant('DURATION', provider, variant),
    CURRENCY: extractVariant('CURRENCY', provider, variant),
    INSTANCE_COUNT: extractVariant('INSTANCE_COUNT', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'INSTANCE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.InstanceType
        }
        case CloudProvider.AZURE: {
          return variant?.properties?.term
        }
        case CloudProvider.ALC: {
          return variant?.instanceType
        }
        case CloudProvider.TCC: {
          return variant?.InstanceType
        }
        default:
          return ''
      }
    }

    case 'SCOPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Scope
        }
        case CloudProvider.AZURE: {
          return variant?.properties?.appliedScopeType
        }
        case CloudProvider.ALC: {
          return variant?.scope
        }
        default:
          return ''
      }
    }

    case 'STATE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.State
        }
        case CloudProvider.AZURE: {
          return variant?.properties?.provisioningState
        }
        case CloudProvider.ALC: {
          return variant?.status
        }
        case CloudProvider.TCC: {
          return variant?.State
        }
        default:
          return ''
      }
    }

    case 'START': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Start
        }
        case CloudProvider.AZURE: {
          return variant?.properties?.purchaseDate
        }
        case CloudProvider.ALC: {
          return variant?.startTime
        }
        case CloudProvider.TCC: {
          return variant?.StartTime
        }
        default:
          return ''
      }
    }

    case 'END': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.End
        }
        case CloudProvider.ALC: {
          return variant?.expiredTime
        }
        case CloudProvider.TCC: {
          return variant?.EndTime
        }
        default:
          return ''
      }
    }
    case 'DURATION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.Duration
        }
        case CloudProvider.TCC: {
          return variant?.Duration
        }
        default:
          return ''
      }
    }
    case 'CURRENCY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CurrencyCode
        }
        case CloudProvider.TCC: {
          return variant?.CurrencyCode
        }
        default:
          return ''
      }
    }
    case 'INSTANCE_COUNT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.InstanceCount
        }
        case CloudProvider.AZURE: {
          return variant?.properties?.quantity
        }
        case CloudProvider.ALC: {
          return variant?.instanceAmount
        }
        case CloudProvider.TCC: {
          return variant?.InstanceCount
        }
        default:
          return ''
      }
    }
  }
}
