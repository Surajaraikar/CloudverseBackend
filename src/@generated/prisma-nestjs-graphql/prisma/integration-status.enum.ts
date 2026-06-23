import { registerEnumType } from '@nestjs/graphql'

export enum IntegrationStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ERROR = 'ERROR',
  INITIALIZING = 'INITIALIZING',
  UNCONFIRMED = 'UNCONFIRMED',
  PENDING = 'PENDING',
  CUR_ERROR = 'CUR_ERROR',
}

registerEnumType(IntegrationStatus, {
  name: 'IntegrationStatus',
  description: undefined,
})
