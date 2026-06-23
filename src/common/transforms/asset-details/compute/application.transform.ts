import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function ComputeApplicationDetailTransform(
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
    LIVE_URL: extractVariant('LIVE_URL', provider, variant),
    TIER_SLUG: extractVariant('TIER_SLUG', provider, variant),
    LIVE_DOMAIN: extractVariant('LIVE_DOMAIN', provider, variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
    UPDATED_ON: extractVariant('UPDATED_ON', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'LIVE_URL': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.live_url
        }
        default:
          return ''
      }
    }
    case 'TIER_SLUG': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.tier_slug
        }
        default:
          return ''
      }
    }
    case 'LIVE_DOMAIN': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.live_domain
        }
        default:
          return ''
      }
    }
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.DO: {
          return variant?.updated_at
        }
        default:
          return ''
      }
    }
  }
}
