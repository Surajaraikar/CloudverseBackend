import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformEcsContainerInstanceDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
    regionId,
    resourceCreatedTime,
  } = resourceData
  return {
    ARN: extractVariant('ARN', provider, variant),
    EC2_INSTANCE_ID: extractVariant('EC2_INSTANCE_ID', provider, variant),
    STATUS: extractVariant('STATUS', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.containerInstanceArn
        }
        default:
          return ''
      }
    }
    case 'STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.status
        }
        default:
          return ''
      }
    }
    case 'EC2_INSTANCE_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.ec2InstanceId
        }
        default:
          return ''
      }
    }
  }
}
