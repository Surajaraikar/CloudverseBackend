import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export type ReservedInstanceTypeMappingType = {
  id?: number
  name: string
  provider: CloudProvider
  regionId: string
  year?: number
  type?: string
  variant?: json
  hourlyCost?: number
}
