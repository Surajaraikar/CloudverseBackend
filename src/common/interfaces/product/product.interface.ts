import { PerspectiveType } from '@prisma/client'
import { ProductTypeEnum } from '../../enums/product-type.enum'
import { ScopeFilterType } from '../../types/scope-filter'

export interface ProductInfoInterface {
  id: number
  name: string
  description: string
  perspectiveType: PerspectiveType
  businessOwners: { name: string }[]
  technicalOwners: { name: string }[]
  type: ProductTypeEnum
  rules: ScopeFilterType[]
}
