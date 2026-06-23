import { PerspectiveType } from '@prisma/client'
import { ProductMappingInterface } from '../../interfaces/product-mapping.interface'
import { CreateOrUpdateProductMappingDto } from '@modules/product-mapping/dto/create-or-update-product-mapping.dto'

export default function ProductMappingTransform(
  orgId: number,
  productId: number,
  productName: string,
  perspectiveType: PerspectiveType,
  data: CreateOrUpdateProductMappingDto[],
): ProductMappingInterface[] {
  return data.map((item) => {
    const { resourceDataId, assetType, percentValue } = item
    return {
      orgId,
      productId,
      productName,
      perspectiveType,
      resourceDataId,
      assetType,
      percentValue,
    }
  })
}
