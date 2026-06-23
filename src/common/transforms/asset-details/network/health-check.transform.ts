import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function NetworkHealthCheckDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    jobInfo: {
      integration: { provider },
    },
    variant,
  } = resourceData
  return {
    CALLER_REFERENCE: extractVariant('CALLER_REFERENCE', provider, variant),
    HEALTH_CHECK_VERSION: extractVariant(
      'HEALTH_CHECK_VERSION',
      provider,
      variant,
    ),
    TYPE: extractVariant('TYPE', provider, variant),
    REQUEST_INTERVAL: extractVariant('REQUEST_INTERVAL', provider, variant),
    FAILURE_THRESHOLD: extractVariant('FAILURE_THRESHOLD', provider, variant),
    FULLY_QUALIFIED_DOMAIN_NAME: extractVariant(
      'FULLY_QUALIFIED_DOMAIN_NAME',
      provider,
      variant,
    ),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'CALLER_REFERENCE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.CallerReference
        }
        default:
          return ''
      }
    }
    case 'HEALTH_CHECK_VERSION': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HealthCheckVersion
        }
        default:
          return ''
      }
    }
    case 'TYPE': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HealthCheckConfig?.Type
        }
        default:
          return ''
      }
    }
    case 'REQUEST_INTERVAL': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HealthCheckConfig?.RequestInterval
        }
        default:
          return ''
      }
    }
    case 'FAILURE_THRESHOLD': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HealthCheckConfig?.FailureThreshold
        }
        default:
          return ''
      }
    }
    case 'FULLY_QUALIFIED_DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.HealthCheckConfig?.FullyQualifiedDomainName
        }
        default:
          return ''
      }
    }
  }
}
