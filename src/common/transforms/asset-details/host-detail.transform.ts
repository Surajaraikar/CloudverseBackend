import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { HostDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function CeHostDetailTransform(
  resourceData: PrismaResourceDataDetail,
): HostDetailInterface {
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
    HOST_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    AVAILABLE_CAPACITY: extractVariant('AVAILABLE_CAPACITY', provider, variant),
    HOST_RECOVERY: extractVariant('HOST_RECOVERY', provider, variant),
    AUTO_PLACEMENT: extractVariant('AUTO_PLACEMENT', provider, variant),
    AVAILABLE_VCPUS: extractVariant('AVAILABLE_VCPUS', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'AVAILABLE_CAPACITY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AvailableCapacity?.AvailableInstanceCapacity[0]
            ?.AvailableCapacity
        }
        default:
          return ''
      }
    }

    case 'HOST_RECOVERY': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HostRecovery
        }
        default:
          return ''
      }
    }

    case 'AUTO_PLACEMENT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AutoPlacement
        }
        default:
          return ''
      }
    }

    case 'AVAILABLE_VCPUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.AvailableCapacity?.AvailableVCpus
        }
        default:
          return ''
      }
    }
  }
}
