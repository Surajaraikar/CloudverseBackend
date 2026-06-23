import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function PlatformMQBrokerDetailTransform(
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
    BROKER_ARN: extractVariant('BROKER_ARN', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    ENGINE_TYPE: extractVariant('ENGINE_TYPE', provider, variant),
    DEPLOYMENT_MODE: extractVariant('DEPLOYMENT_MODE', provider, variant),
    HOST_INSTANCE_TYPE: extractVariant('HOST_INSTANCE_TYPE', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'BROKER_ARN': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.BrokerArn
        }
        default:
          return ''
      }
    }
    case 'ENGINE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.EngineType
        }
        default:
          return ''
      }
    }
    case 'DEPLOYMENT_MODE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.DeploymentMode === 'SINGLE_INSTANCE'
            ? 'Single-instance broker'
            : 'Active/standby broker'
        }
        default:
          return ''
      }
    }
    case 'HOST_INSTANCE_TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HostInstanceType
        }
        default:
          return ''
      }
    }
  }
}
