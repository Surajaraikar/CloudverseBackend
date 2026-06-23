import { Resolver } from '@nestjs/graphql'
import { HostedZone } from './entities/hosted-zone.entity'

@Resolver(() => HostedZone)
export class HostedZoneResolver {
  constructor() {}
}
