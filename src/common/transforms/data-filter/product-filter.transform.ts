import { DataFilterType } from '../../types/data-filter'
import { ProductInfoInterface } from '@common/interfaces/product/product.interface'

export default function ProductDataFilterTransform(
  data: ProductInfoInterface[],
): DataFilterType[] {
  return data.map((app) => ({
    label: app.name,
    value: app.id,
  }))
}
