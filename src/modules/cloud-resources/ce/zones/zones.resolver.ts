import { Resolver } from '@nestjs/graphql'
import { ZonesService } from './zones.service'
import { Zone } from './entities/zone.entity'

@Resolver(() => Zone)
export class ZonesResolver {
  constructor(private readonly zonesService: ZonesService) {}
}
