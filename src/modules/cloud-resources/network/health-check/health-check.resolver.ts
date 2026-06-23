import { Resolver } from '@nestjs/graphql'
import { HealthCheck } from './entities/health-check.entity'

@Resolver(() => HealthCheck)
export class HealthCheckResolver {
  constructor() {}
}
