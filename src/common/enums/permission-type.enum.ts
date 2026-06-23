// permission-template.enum.ts
import { registerEnumType } from '@nestjs/graphql';

export enum PermissionType {
  BASIC = 'BASIC',
  SCHEDULER = 'SCHEDULER',
  AUTOMATION = 'AUTOMATION',
}

registerEnumType(PermissionType, {
  name: 'PermissionType',
  description: 'Valid permission template types',
});