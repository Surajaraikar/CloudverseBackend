import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { ApplicationLoadBalancerDetailInterface } from '@common/interfaces/asset-detail.interface'

export default function CeApplicationLoadBalancerDetailTransform(
  resourceData: PrismaResourceDataDetail,
): ApplicationLoadBalancerDetailInterface {
  const {
    cloudId,
    regionId,
    createdBy,
    updatedBy,
    resourceCreatedTime,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    REGION: regionId,
    LOAD_BALANCER_ID: cloudId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
    VPC_ID: extractVariant('VPC_ID', provider, variant),
    DNS_NAME: extractVariant('DNS_NAME', provider, variant),
    ADDRESS_TYPE: extractVariant('ADDRESS_TYPE', provider, variant),
    RESOURCE_GROUP_ID: extractVariant('RESOURCE_GROUP_ID', provider, variant),
    ADDRESS_ALLOCATED_MODE: extractVariant(
      'ADDRESS_ALLOCATED_MODE',
      provider,
      variant,
    ),
    BUSSINESS_STATUS: extractVariant('BUSSINESS_STATUS', provider, variant),
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.vpcId
        }
        default:
          return ''
      }
    }
    case 'DNS_NAME': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.DNSName
        }
        default:
          return ''
      }
    }
    case 'ADDRESS_TYPE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.addressType
        }
        default:
          return ''
      }
    }
    case 'RESOURCE_GROUP_ID': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.resourceGroupId
        }
        default:
          return ''
      }
    }
    case 'ADDRESS_ALLOCATED_MODE': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.addressAllocatedMode
        }
        default:
          return ''
      }
    }
    case 'BUSSINESS_STATUS': {
      switch (provider) {
        case CloudProvider.ALC: {
          return variant?.loadBalancerBussinessStatus
        }
        default:
          return ''
      }
    }
  }
}
