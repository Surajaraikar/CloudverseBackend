import { ScopeTypeEnum } from '../enums/scope-type.enum'
import { ScopeOperatorEnum } from '../enums/scope-operator.enum'

export type ScopeFilterType = {
  type: ScopeTypeEnum
  operator: ScopeOperatorEnum
  values: string[] | number[]
  order?: number
  id?: number
}
