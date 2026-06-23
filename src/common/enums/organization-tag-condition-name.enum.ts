import { registerEnumType } from '@nestjs/graphql'

export enum OrganizationTagConditionNameEnum {
  PRODUCTION_TAG = 'PRODUCTION_TAG',
}

registerEnumType(OrganizationTagConditionNameEnum, {
  name: 'OrganizationTagConditionNameEnum',
})

export enum OrganizationTagConditionEnum {
  EVERY = 'EVERY',
  NONE = 'NONE',
  SOME = 'SOME',
}

registerEnumType(OrganizationTagConditionEnum, {
  name: 'OrganizationTagConditionEnum',
})
