import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsPlatformElementalMediaLiveInputInterface } from '@modules/cloud-resources/platform/elemental-medialive-input/aws/aws.elemental-medialive-input.service'

export default function AwsPlatformElementalMediaLiveInputDisplayTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
    cloudId,
  } = resourceData

  return {
    ID: cloudId,
    DESTINATIONS: extractVariant('DESTINATIONS', provider, variant),
    INPUT_CLASS: extractVariant('INPUT_CLASS', provider, variant),
    SOURCES: extractVariant('SOURCES', provider, variant),
    TYPE: extractVariant('TYPE', provider, variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'INPUT_CLASS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaLiveInputInterface)
            ?.InputClass
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsPlatformElementalMediaLiveInputInterface)?.Type
        }
        default:
          return ''
      }
    }
    case 'DESTINATIONS': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { Destinations } =
            variant as AwsPlatformElementalMediaLiveInputInterface
          return Destinations?.map((destination) => destination.Url).join(', ')
        }
        default:
          return ''
      }
    }
    case 'SOURCES': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { Sources } =
            variant as AwsPlatformElementalMediaLiveInputInterface
          return Sources?.map((source) => source.Url).join(', ')
        }
        default:
          return ''
      }
    }
  }
}
