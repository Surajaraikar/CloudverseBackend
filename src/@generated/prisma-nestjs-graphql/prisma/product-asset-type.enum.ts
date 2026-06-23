import { registerEnumType } from '@nestjs/graphql'

export enum ProductAssetType {
  SHARED = 'SHARED',
  DEDICATED = 'DEDICATED',
  AUTO_RULE = 'AUTO_RULE',
  RE_ALLOCATED = 'RE_ALLOCATED',
  ALLOCATED = 'ALLOCATED',
}

registerEnumType(ProductAssetType, {
  name: 'ProductAssetType',
  description: undefined,
})
