import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AwsElementalMediaPackagePackagingGroupInterface } from '@modules/cloud-resources/platform/elemental-mediapackage-packaging-group/aws/aws.service'

export default function PlatformMediaPackagePackagingGroupDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    regionId,
    resourceCreatedTime,
    cloudId,
  } = resourceData
  return {
    ID: cloudId,
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    DOMAIN_NAME: extractVariant('DOMAIN_NAME', provider, variant),
    EGRESS_ACCESS_LOGS: extractVariant('EGRESS_ACCESS_LOGS', provider, variant),
    APPROXIMATE_ASSET_COUNT: extractVariant(
      'APPROXIMATE_ASSET_COUNT',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsElementalMediaPackagePackagingGroupInterface)
            ?.DomainName
        }
        default:
          return ''
      }
    }
    case 'EGRESS_ACCESS_LOGS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsElementalMediaPackagePackagingGroupInterface)
            ?.EgressAccessLogs?.LogGroupName
        }
        default:
          return ''
      }
    }
    case 'APPROXIMATE_ASSET_COUNT': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsElementalMediaPackagePackagingGroupInterface)
            ?.ApproximateAssetCount
        }
        default:
          return ''
      }
    }
    default:
      return ''
  }
}
