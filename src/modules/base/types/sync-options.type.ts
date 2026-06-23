import { ArgsType } from '@nestjs/graphql'

@ArgsType()
export class SyncOptionBaseType<T> {
  start?: T
  end?: T
}
