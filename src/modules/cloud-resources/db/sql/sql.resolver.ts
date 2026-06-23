import { Resolver } from '@nestjs/graphql'
import { Sql } from './entities/sql.entity'

@Resolver(() => Sql)
export class SqlResolver {
  constructor() {}
}
