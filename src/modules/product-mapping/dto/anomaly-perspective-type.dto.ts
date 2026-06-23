import { registerEnumType } from '@nestjs/graphql'

export enum AnomalyPerspectiveEnum {
  PRODUCT = 'PRODUCT',
  CUSTOMER = 'CUSTOMER',
  PROJECT = 'PROJECT',
  ENVIRONMENT = 'ENVIRONMENT',
  COMMON_SERVICE = 'COMMON_SERVICE',
}

registerEnumType(AnomalyPerspectiveEnum, {
  name: 'AnomalyPerspectiveEnum',
  description: 'Anomaly Perspective Types',
})
