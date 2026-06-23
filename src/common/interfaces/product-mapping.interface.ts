import { ProductAssetType } from '@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'
export interface ProductMappingInterface {
  orgId: number
  productId: number
  productName: string
  resourceDataId: number
  assetType: ProductAssetType
  percentValue: number
}
