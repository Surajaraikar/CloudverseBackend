import { CloudProvider } from '@prisma/client'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { AwsCloudFrontStreamingDistributionSummaryInterface } from '@modules/cloud-resources/cdn/cloudfront/cloudfront-streaming-distribution/aws/aws-cloudfront-streaming-distribution.service'

export default function AwsCloudFrontStreamingDistributionDisplayTransform(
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
          return (variant as AwsCloudFrontStreamingDistributionSummaryInterface)
            ?.Id
        }
        default:
          return ''
      }
    }
    case 'DOMAIN_NAME': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontStreamingDistributionSummaryInterface)
            ?.DomainName
        }
        default:
          return ''
      }
    }
    case 'STATUS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontStreamingDistributionSummaryInterface)
            ?.Status
        }
        default:
          return ''
      }
    }
    case 'ORIGINS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontStreamingDistributionSummaryInterface)
            ?.S3Origin?.DomainName
        }
        default:
          return ''
      }
    }
    case 'PRICE_CLASS': {
      switch (provider) {
        case CloudProvider.AWS: {
          return (variant as AwsCloudFrontStreamingDistributionSummaryInterface)
            ?.PriceClass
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
              variant as AwsCloudFrontStreamingDistributionSummaryInterface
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
