import { Resolver } from '@nestjs/graphql'
import { SqlManageInstance } from './entities/sql-manage-instance.entity'

@Resolver(() => SqlManageInstance)
export class SqlManageInstanceResolver {
  constructor() {}
}
