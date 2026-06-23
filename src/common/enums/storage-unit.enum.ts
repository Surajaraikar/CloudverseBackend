import { registerEnumType } from '@nestjs/graphql'

export enum StorageUnitEnum {
  KB = 'KB',
  MB = 'MB',
  GB = 'GB',
  TB = 'TB',
}

registerEnumType(StorageUnitEnum, {
  name: 'StorageUnitEnum',
  description: undefined,
})
