import { registerEnumType } from '@nestjs/graphql'

export enum AddCommonServiceType {
  COST_SHARE = 'COST_SHARE',
  MANUAL = 'MANUAL',
}

registerEnumType(AddCommonServiceType, {
  name: 'AddCommonServiceType',
})
