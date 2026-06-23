import { registerEnumType } from '@nestjs/graphql'

export enum ResourceDataPricingModeEnum {
  ON_DEMAND = 'ON_DEMAND',
  SPOT = 'SPOT',
  RESERVED = 'RESERVED',
}

registerEnumType(ResourceDataPricingModeEnum, {
  name: 'ResourceDataPricingModeEnum',
  description: 'Resource Data Pricing Mode Enum',
})
