import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsCloudFrontDistributionSummaryInterface } from '@modules/cloud-resources/cdn/cloudfront/cloudfront-distribution/aws/aws-cloudfront-distribution.service'

export default function AwsCloudFrontDistributionDisplayTransform(
  cfDistribution: PrismaResourceDataDetail,
) {
  const {
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = cfDistribution

  return {
    ID: extractVariant('ID', provider, variant),
    DOMAIN_NAME: extractVariant('DOMAIN_NAME', provider, variant),
    STATUS: extractVariant('STATUS', provider, variant),
    ORIGINS: extractVariant('ORIGINS', provider, variant),
    PRICE_CLASS: extractVariant('PRICE_CLASS', provider, variant),
    HTTP_VERSION: extractVariant('HTTP_VERSION', provider, variant),
    IS_IPV6_ENABLED: extractVariant('IS_IPV6_ENABLED', provider, variant),
    IS_STAGING: extractVariant('IS_STAGING', provider, variant),
    UPDATED_ON: extractVariant('UPDATED_ON', provider, variant),
  }
}

const extractVariant = (
  field: string,
  provider: CloudProvider,
  variant: any,
) => {
  switch (field) {
    case 'ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontDistributionSummaryInterface)?.Id
        }
        default:
          return ''
      }
    }
    case 'DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontDistributionSummaryInterface)
            ?.DomainName
        }
        default:
          return ''
      }
    }
    case 'STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontDistributionSummaryInterface)?.Status
        }
        default:
          return ''
      }
    }
    case 'ORIGINS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (
            variant as AwsCloudFrontDistributionSummaryInterface
          )?.Origins.Items.map(
            (
              item: AwsCloudFrontDistributionSummaryInterface['Origins']['Items'][number],
            ) => item.DomainName,
          ).join(', ')
        }
        default:
          return ''
      }
    }
    case 'HTTP_VERSION': {
      switch (provider) {
        case CloudProvider.AWS: {
          const { HttpVersion: httpVersion } =
            variant as AwsCloudFrontDistributionSummaryInterface

          const httpVersionMap = {
            HTTP1_1: 'HTTP/1.1, HTTP/1.0',
            HTTP2: 'HTTP/2, HTTP/1.1, HTTP/1.0',
            HTTP3: 'HTTP/3, HTTP/1.1, HTTP/1.0',
            HTTP2and3: 'HTTP/3, HTTP/2, HTTP/1.1, HTTP/1.0',
          }
          return httpVersionMap[httpVersion] ?? httpVersion
        }
        default:
          return ''
      }
    }
    case 'PRICE_CLASS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontDistributionSummaryInterface)
            ?.PriceClass
        }
        default:
          return ''
      }
    }
    case 'IS_IPV6_ENABLED': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontDistributionSummaryInterface)
            ?.IsIPV6Enabled
            ? 'Yes'
            : 'No'
        }
        default:
          return ''
      }
    }
    case 'IS_STAGING': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontDistributionSummaryInterface)?.Staging
            ? 'Yes'
            : 'No'
        }
        default:
          return ''
      }
    }
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.AWS: {
          return new Date(
            (
              variant as AwsCloudFrontDistributionSummaryInterface
            )?.LastModifiedTime,
          )
        }
        default:
          return ''
      }
    }
    default:
      return ''
  }
}
