import { registerEnumType } from '@nestjs/graphql'

export enum TagType {
  AUTO_DISCOVERY = 'AUTO_DISCOVERY',
  SERVICE_CATEGORY = 'SERVICE_CATEGORY',
  USER_DEFINE = 'USER_DEFINE',
  ACCOUNT = 'ACCOUNT',
  LINE_ITEM = 'LINE_ITEM',
}

registerEnumType(TagType, { name: 'TagType', description: undefined })
