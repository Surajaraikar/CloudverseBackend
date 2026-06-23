import { ProductAssetType } from '@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'
export interface MarkSharedResourceInterface {
  id: number
  assetType: ProductAssetType
  selectedValue: number
  availableValue: number
}

export interface NoOfAssetInterface {
  dedicated: number
  shared: number
}

export interface ProductMappingNoOfAssetsInterface {
  id?: number
  noOfAssets: NoOfAssetInterface
}
