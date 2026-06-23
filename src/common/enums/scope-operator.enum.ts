import { registerEnumType } from '@nestjs/graphql'

export enum ScopeOperatorEnum {
  IS = 'IS',
  IS_NOT = 'IS_NOT',
  CONTAINS = 'CONTAINS',
  DOES_NOT_CONTAIN = 'DOES_NOT_CONTAIN',
  IS_IN = 'IS_IN',
  IS_NOT_IN = 'IS_NOT_IN',
}

registerEnumType(ScopeOperatorEnum, {
  name: 'ScopeOperatorEnum',
  description: undefined,
})
