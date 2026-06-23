import { ProductAssetType } from '@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'
import { MarkSharedResourceInterface } from '../../interfaces/product-mark-shared-resource.interface'
import { ProductMapping } from '@generated/prisma-nestjs-graphql/product-mapping/product-mapping.model'

export default function MarkSharedResourcesTransform(
  productId: number,
  resourceIds: number[],
  productMappings: ProductMapping[],
): MarkSharedResourceInterface[] {
  return resourceIds.map((rid) => {
    // check if asset is already belonged to any product
    const existProductMappings = productMappings.filter(
      (productMapping) => productMapping.resourceDataId === rid,
    )

    let assetType = ProductAssetType.SHARED

    const baseMarkSharedResource = {
      id: rid,
      assetType: ProductAssetType.SHARED,
      selectedValue: 0,
      availableValue: 100,
    }

    if (existProductMappings.length === 0) {
      return baseMarkSharedResource
    }

    // check if asset is belonged to current product
    const currentProductMapping = existProductMappings.find(
      (productMapping) => productMapping.productId === productId,
    )

    if (!currentProductMapping) {
      return baseMarkSharedResource
    }

    assetType =
      currentProductMapping.percentValue === 100 &&
      existProductMappings.length > 1
        ? ProductAssetType.SHARED
        : ProductAssetType.DEDICATED

    return {
      id: rid,
      assetType,
      selectedValue: currentProductMapping.percentValue,
      availableValue: 100,
    }
  })
}
