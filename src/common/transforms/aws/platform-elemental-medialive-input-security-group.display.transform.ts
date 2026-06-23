import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsPlatformElementalMediaLiveInputSecurityGroupInterface } from '@modules/cloud-resources/platform/elemental-medialive-input-security-group/aws/aws.elemental-medialive-input-security-group.service'

export default function AwsPlatformElementalMediaLiveInputSecurityGroupDisplayTransform(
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
    INPUTS: extractVariant('INPUTS', provider, variant),
    WHILTELIST_RULES: extractVariant('WHILTELIST_RULES', provider, variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'INPUTS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsPlatformElementalMediaLiveInputSecurityGroupInterface
          )?.Inputs.join(', ')
        }
        default:
          return ''
      }
    }
    case 'WHILTELIST_RULES': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { WhitelistRules } =
            variant as AwsPlatformElementalMediaLiveInputSecurityGroupInterface
          return WhitelistRules?.map((item) => item.Cidr).join(', ')
        }
        default:
          return ''
      }
    }
  }
}
