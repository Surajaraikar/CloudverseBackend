import { registerEnumType } from '@nestjs/graphql'

export enum IntegrationType {
  MEMBER = 'MEMBER',
  MASTER = 'MASTER',
}

registerEnumType(IntegrationType, {
  name: 'IntegrationType',
  description: undefined,
})
