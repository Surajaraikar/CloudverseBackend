import { Resolver } from '@nestjs/graphql'
import { RegionsService } from './regions.service'
import { Region } from './entities/region.entity'

@Resolver(() => Region)
export class RegionsResolver {
  constructor(private readonly regionsService: RegionsService) {}
}
