import { registerEnumType } from '@nestjs/graphql'

export enum AssetUsageUnit {
  HRS = 'Hrs',
}

registerEnumType(AssetUsageUnit, { name: 'AssetUsageUnit' })
