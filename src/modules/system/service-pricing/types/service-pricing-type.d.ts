import { ServicePricingServiceType } from '@common/types/service-pricing'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PricingMode } from '@prisma/client'

export type ServicePricingType = {
  id?: number
  service: ServicePricingServiceType
  type?: string
  name?: string
  provider: CloudProvider
  pricingMode?: PricingMode
  hourlyCost?: number
  regionId?: string
  variant?: json
}
