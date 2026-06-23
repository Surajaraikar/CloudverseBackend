import { ScopeOperatorEnum } from '../enums/scope-operator.enum'
import { ScopeTypeEnum } from '../enums/scope-type.enum'
export type FilterConditionType = {
  type: ScopeTypeEnum
  operator: ScopeOperatorEnum
  values: any[]
}
