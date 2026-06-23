import { registerEnumType } from '@nestjs/graphql'

export enum Frequency {
  YEARLY = 'YEARLY',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  DAILY = 'DAILY',
}

registerEnumType(Frequency, { name: 'Frequency' })
