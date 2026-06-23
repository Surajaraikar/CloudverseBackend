import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function LoadBalancerElasticIpDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    regionId,
    resourceCreatedTime,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    DESCRIPTION: extractVariant('DESCRIPTION', provider, resourceData.variant),
    IP_ADDRESS: extractVariant('IP_ADDRESS', provider, resourceData.variant),
    UPDATED_ON: extractVariant('UPDATED_ON', provider, resourceData.variant),
    REGION: regionId,
    CREATED_ON: resourceCreatedTime,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'DESCRIPTION': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.description
        }
        default:
          return ''
      }
    }
    case 'IP_ADDRESS': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.vip_address
        }
        default:
          return ''
      }
    }
    case 'UPDATED_ON': {
      switch (provider) {
        case CloudProvider.HUAWEI: {
          return variant?.updated_at
        }
        default:
          return ''
      }
    }
  }
}
