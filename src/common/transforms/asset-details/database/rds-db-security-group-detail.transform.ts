import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'

export default function RdsDbSecurityGroupDetailsTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    name,
    regionId,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData
  return {
    VPC_ID: extractVariant('VPC_ID', provider, resourceData.variant),
    REGION: regionId,
    DB_SECURITY_GROUP: name,
  }
}

const extractVariant = (field: string, provider: string, variant: any) => {
  switch (field) {
    case 'VPC_ID': {
      switch (provider) {
        case CloudProvider.AWS: {
          return variant?.VpcId
        }
        default:
          return ''
      }
    }
  }
}
