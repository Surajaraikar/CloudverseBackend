import { Resolver } from '@nestjs/graphql'
import { TableStorage } from './entities/table-storage.entity'

@Resolver(() => TableStorage)
export class TableStorageResolver {
  constructor() {}
}
