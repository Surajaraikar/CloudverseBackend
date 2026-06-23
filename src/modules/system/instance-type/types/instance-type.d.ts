import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export type InstanceTypeMappingType = {
  id?: number
  name: string
  provider: CloudProvider | string
  regionId: string
  cpu: number
  memory: number
  variant?: json
  hourlyCost?: number
  operatingSystem?: string
  tenancy?: string
}
