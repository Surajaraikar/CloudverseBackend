import { registerEnumType } from '@nestjs/graphql'

export enum ProductTypeEnum {
  RULE = 'RULE',
  MANUAL = 'MANUAL',
  ACCOUNT = 'ACCOUNT',
  SERVICE = 'SERVICE',
  UNALLOCATED = 'UNALLOCATED',
}

registerEnumType(ProductTypeEnum, {
  name: 'ProductTypeEnum',
  description: undefined,
})
