import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsPlatformElementalMediaConnectFlowInterface } from '@modules/cloud-resources/platform/elemental-mediaconnect-flow/aws/aws.elemental-mediaconnect-flow.service'

export default function AwsPlatformElementalMediaConnectFlowDisplayTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
    regionId,
    zoneId,
    cloudId,
  } = resourceData

  return {
    ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    DESCRIPTION: extractVariant('DESCRIPTION', provider, variant),
    SOURCE_TYPE: extractVariant('SOURCE_TYPE', provider, variant),
    MAINTENANCE: extractVariant('MAINTENANCE', provider, variant),
    // TODO: map data for Entitlements, VpcInterfaces, Outputs, Sources
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'DESCRIPTION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaConnectFlowInterface)
            ?.Description
        }
        default:
          return ''
      }
    }
    case 'SOURCE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaConnectFlowInterface)
            ?.SourceType
        }
        default:
          return ''
      }
    }
    case 'MAINTENANCE': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { Maintenance } =
            variant as AwsPlatformElementalMediaConnectFlowInterface
          return [
            Maintenance?.MaintenanceDay,
            Maintenance?.MaintenanceDeadline,
            Maintenance?.MaintenanceScheduledDate,
            Maintenance?.MaintenanceStartHour,
          ]
            .filter(Boolean)
            .join(' - ')
        }
        default:
          return ''
      }
    }
  }
}
