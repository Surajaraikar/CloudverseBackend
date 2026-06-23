import { registerEnumType } from '@nestjs/graphql'

export enum ScopePerspectiveHierarchyTypeEnum {
  ROOT = 'ROOT',
  ORG = 'ORG',
  ENTITY = 'ENTITY',
}

registerEnumType(ScopePerspectiveHierarchyTypeEnum, {
  name: 'ScopePerspectiveTypeEnum',
  description: undefined,
})
