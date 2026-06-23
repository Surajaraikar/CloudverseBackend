import { Resolver } from '@nestjs/graphql'
import { CosmosDb } from './entities/cosmos-db.entity'

@Resolver(() => CosmosDb)
export class CosmosDbResolver {
  constructor() {}
}
