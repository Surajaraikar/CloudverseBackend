import { Resolver } from '@nestjs/graphql'
import { RdsInstance } from './entities/rds-instance.entity'

@Resolver(() => RdsInstance)
export class RdsInstanceResolver {
  constructor() {}
}
