import { registerEnumType } from '@nestjs/graphql'

export enum ServicePricingServiceType {
  DYNAMO_DB = 'DYNAMO_DB',
  ESB = 'ESB',
}
registerEnumType(ServicePricingServiceType, {
  name: 'ServicePricingServiceType',
  description: undefined,
})

export enum DynamoDBType {
  STANDARD = 'STANDARD',
  STANDARD_INFREQUENT_ACCESS = 'STANDARD_INFREQUENT_ACCESS',
}

export enum DynamoDBPricingType {
  PROVISIONED_READ_UNIT = 'Provisioned Read Units',
  PROVISIONED_READ_UNIT_IA = 'Provisioned Read Units IA',
  PROVISIONED_WRITE_UNIT = 'Provisioned Write Units',
  PROVISIONED_WRITE_UNIT_IA = 'Provisioned Write Units IA',
}

export enum ESBType {
  gp2 = 'gp2',
  gp3 = 'gp3',
  io1 = 'io1',
  io2 = 'io2',
  sc1 = 'sc1',
  st1 = 'st1',
  standard = 'standard',
}

export const ESBPricingType = {
  [ESBType.gp2]: 'Storage General Purpose gp2 GB Mo',
  [ESBType.gp3]: 'Storage General Purpose gp3 GB Mo',
  [ESBType.io1]: 'Storage Provisioned IOPS io1 GB Mo',
  [ESBType.io2]: 'Storage Provisioned IOPS io2 GB Mo',
  [ESBType.sc1]: 'Storage Cold HDD sc1 GB Mo',
  [ESBType.st1]: 'Storage Throughput Optimized HDD st1 GB Mo',
  [ESBType.standard]: 'Storage Magnetic standard GB Mo',
}
