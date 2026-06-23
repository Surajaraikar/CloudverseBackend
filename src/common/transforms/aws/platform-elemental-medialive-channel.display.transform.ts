import moment from 'moment'
import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsPlatformElementalMediaLiveChannelInterface } from '@modules/cloud-resources/platform/elemental-medialive-channel/aws/aws.elemental-medialive-channel.service'

export default function AwsPlatformElementalMediaLiveChannelDisplayTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
    cloudId,
    regionId,
  } = resourceData

  return {
    ID: cloudId,
    REGION: regionId,
    CHANNEL_CLASS: extractVariant('CHANNEL_CLASS', provider, variant),
    INPUT_SPECIFICATION: extractVariant(
      'INPUT_SPECIFICATION',
      provider,
      variant,
    ),
    INPUT_ATTACHMENTS: extractVariant('INPUT_ATTACHMENTS', provider, variant),
    EGRESS_ENDPOINT: extractVariant('EGRESS_ENDPOINT', provider, variant),
    ROLE_ARN: extractVariant('ROLE_ARN', provider, variant),
    MAINTENANCE: extractVariant('MAINTENANCE', provider, variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'CHANNEL_CLASS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaLiveChannelInterface)
            ?.ChannelClass
        }
        default:
          return ''
      }
    }
    case 'INPUT_SPECIFICATION': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { InputSpecification } =
            variant as AwsPlatformElementalMediaLiveChannelInterface
          return [
            InputSpecification?.Codec,
            InputSpecification?.Resolution,
            InputSpecification?.MaximumBitrate,
          ]
            .filter(Boolean)
            .join(' - ')
        }
        default:
          return ''
      }
    }
    case 'INPUT_ATTACHMENTS': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { InputAttachments } =
            variant as AwsPlatformElementalMediaLiveChannelInterface
          return InputAttachments?.map((ia) => ia.InputAttachmentName).join(
            ', ',
          )
        }
        default:
          return ''
      }
    }
    case 'EGRESS_ENDPOINT': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { EgressEndpoints } =
            variant as AwsPlatformElementalMediaLiveChannelInterface
          return EgressEndpoints?.map((ia) => ia.SourceIp).join(', ')
        }
        default:
          return ''
      }
    }
    case 'ROLE_ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaLiveChannelInterface)
            ?.RoleArn
        }
        default:
          return ''
      }
    }
    case 'MAINTENANCE': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { Maintenance } =
            variant as AwsPlatformElementalMediaLiveChannelInterface

          if (Maintenance?.MaintenanceDay && Maintenance.MaintenanceStartTime) {
            const [hour, minute] = Maintenance.MaintenanceStartTime.split(':')
            const startTime = moment()
              .day(Maintenance.MaintenanceDay)
              .set('h', parseInt(hour))
              .set('m', parseInt(minute))
            const endTime = moment(startTime).add(2, 'h')
            return `${startTime.format('dddd HH:mm')} - ${endTime.format(
              'dddd HH:mm',
            )} UTC`
          }

          return [
            Maintenance?.MaintenanceDay,
            Maintenance?.MaintenanceStartTime,
            Maintenance?.MaintenanceScheduledDate,
            Maintenance?.MaintenanceDeadline,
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
